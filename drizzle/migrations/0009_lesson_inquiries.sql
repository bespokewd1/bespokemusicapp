CREATE TABLE public.lesson_inquiries (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(), details jsonb NOT NULL CHECK (jsonb_typeof(details)='object' AND octet_length(details::text)<=6000), phone_key text NOT NULL);
CREATE INDEX lesson_inquiries_created_idx ON public.lesson_inquiries(created_at DESC, id);
CREATE INDEX lesson_inquiries_phone_idx ON public.lesson_inquiries(phone_key, created_at);
GRANT SELECT, DELETE ON public.lesson_inquiries TO authenticated;
GRANT ALL ON public.lesson_inquiries TO service_role;
ALTER TABLE public.lesson_inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owner reads lesson inquiries" ON public.lesson_inquiries FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Owner deletes lesson inquiries" ON public.lesson_inquiries FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE FUNCTION public.submit_lesson_inquiry(inquiry jsonb) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE phone text; result uuid;
BEGIN
IF jsonb_typeof(inquiry) IS DISTINCT FROM 'object' OR octet_length(inquiry::text)>6000 THEN RAISE EXCEPTION 'Please check your answers.'; END IF;
IF length(trim(coalesce(inquiry->>'name',''))) NOT BETWEEN 2 AND 100 OR length(coalesce(inquiry->>'availability','')) NOT BETWEEN 2 AND 200 OR length(coalesce(inquiry->>'note',''))>500 OR length(coalesce(inquiry->>'email',''))>254 OR coalesce(inquiry->>'phone','') !~ '^[+()0-9 .-]{7,25}$' THEN RAISE EXCEPTION 'Please check your contact details and availability.'; END IF;
IF coalesce(inquiry->>'student','') NOT IN ('My child','Myself','Family') OR coalesce(inquiry->>'level','') NOT IN ('No experience yet','Know a few chords','Returning after a break') OR coalesce(inquiry->>'location','') NOT IN ('Watt home studio','In-home lessons') OR coalesce(inquiry->>'goal','') NOT IN ('Play favourite songs','Chords and strumming','Learn for fun','Not sure yet') THEN RAISE EXCEPTION 'Please select your lesson preferences.'; END IF;
phone := regexp_replace(inquiry->>'phone','[^0-9]','','g');
IF length(phone)<10 THEN RAISE EXCEPTION 'Please include your area code.'; END IF;
PERFORM pg_advisory_xact_lock(hashtextextended(phone,0));
IF EXISTS (SELECT 1 FROM public.lesson_inquiries WHERE phone_key=phone AND created_at>now()-interval '5 minutes') THEN RAISE EXCEPTION 'An inquiry was already sent from this number. Please wait five minutes before sending another.'; END IF;
INSERT INTO public.lesson_inquiries(details,phone_key) VALUES (jsonb_build_object('name',trim(inquiry->>'name'),'phone',inquiry->>'phone','email',coalesce(inquiry->>'email',''),'student',inquiry->>'student','level',inquiry->>'level','location',inquiry->>'location','goal',inquiry->>'goal','availability',trim(inquiry->>'availability'),'note',coalesce(inquiry->>'note','')),phone) RETURNING id INTO result;
RETURN result;
END;
$$;
REVOKE ALL ON FUNCTION public.submit_lesson_inquiry(jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.submit_lesson_inquiry(jsonb) TO anon,authenticated;