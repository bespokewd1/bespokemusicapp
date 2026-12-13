DROP POLICY IF EXISTS "song images read" ON storage.objects;
CREATE POLICY "song images read" ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'song-images' AND (
    (storage.foldername(name))[1] = (select auth.uid())::text
    OR (
      (storage.foldername(name))[1] = 'demo' AND (
        (select public.has_role((select auth.uid()), 'admin'))
        OR EXISTS (
          SELECT 1 FROM public.songs s
          WHERE s.owner_id IS NULL AND s.published
            AND s.images @> jsonb_build_array(jsonb_build_object('path', storage.objects.name))
        )
      )
    )
  )
);