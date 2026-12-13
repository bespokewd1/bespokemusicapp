import { describe, expect, it } from "vitest";
import { lessonInquirySchema, lessonSms } from "../lib/lesson-inquiry";

const inquiry = { name: "Sam Taylor", phone: "780-555-0100", email: "", student: "My child", level: "No experience yet", location: "Watt home studio", goal: "Learn for fun", availability: "Tuesday & Thursday after 6:00 PM", note: "Age 10" };
describe("lesson inquiry", () => {
  it("prepares a studio text with the selected answers and safely encoded notes", () => {
    const url = lessonSms(inquiry);
    expect(url.startsWith("sms:+17802638028?body=")).toBe(true);
    expect(decodeURIComponent(url.split("body=")[1] ?? "")).toContain("Experience: No experience yet");
    expect(url).toContain("%26");
  });
  it("requires real contact details and accepts an optional email", () => {
    expect(lessonInquirySchema.safeParse(inquiry).success).toBe(true);
    expect(lessonInquirySchema.safeParse({ ...inquiry, phone: "123" }).success).toBe(false);
    expect(lessonInquirySchema.safeParse({ ...inquiry, email: "invalid" }).success).toBe(false);
    expect(lessonInquirySchema.safeParse({ ...inquiry, name: "" }).success).toBe(false);
  });
  it("requires the visitor’s availability and includes it in the inquiry without booking a slot", () => {
    expect(lessonInquirySchema.safeParse({ ...inquiry, availability: "  " }).success).toBe(false);
    const body = decodeURIComponent(lessonSms(inquiry).split("body=")[1] ?? "");
    expect(body).toContain("Preferred availability: Tuesday & Thursday after 6:00 PM");
  });
});