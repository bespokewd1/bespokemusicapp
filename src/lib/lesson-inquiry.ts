import { z } from "zod";

export const lessonInquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your real name.").max(100),
  phone: z.string().trim().regex(/^[+()\d\s.-]{7,25}$/, "Please enter a valid phone number.").refine(value => value.replace(/\D/g, "").length >= 10, "Please include your area code."),
  email: z.union([z.string().trim().email().max(254), z.literal("")]),
  student: z.enum(["My child", "Myself", "Family"]),
  level: z.enum(["No experience yet", "Know a few chords", "Returning after a break"]),
  location: z.enum(["Watt home studio", "In-home lessons"]),
  goal: z.enum(["Play favourite songs", "Chords and strumming", "Learn for fun", "Not sure yet"]),
  note: z.string().trim().max(500),
});

export function lessonSms(input: unknown) {
  const d = lessonInquirySchema.parse(input);
  const body = ["Hi Bespoke Music! I'd like to check guitar lesson availability.", `Name: ${d.name}`, `Phone: ${d.phone}`, d.email && `Email: ${d.email}`, `Lessons for: ${d.student}`, `Experience: ${d.level}`, `Location: ${d.location}`, `Goal: ${d.goal}`, d.note && `Availability / notes: ${d.note}`].filter(Boolean).join("\n");
  return `sms:+17802638028?body=${encodeURIComponent(body)}`;
}