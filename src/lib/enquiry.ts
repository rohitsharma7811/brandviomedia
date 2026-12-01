export type Enquiry = {
  name: string;
  email: string;
  company: string;
  phone: string;
  country: string;
  service: string;
  source: string;
  message: string;
};

const LIMITS: Record<keyof Enquiry, number> = {
  name: 100,
  email: 200,
  company: 150,
  phone: 40,
  country: 80,
  service: 80,
  source: 60,
  message: 4000,
};
const REQUIRED: (keyof Enquiry)[] = ["name", "email", "country", "service", "message"];

/** Validates untrusted form input. Single-line fields lose newlines so they can't inject mail headers. */
export function parseEnquiry(fd: FormData): { data: Enquiry; error?: never } | { data?: never; error: string } {
  const data = {} as Enquiry;
  for (const key of Object.keys(LIMITS) as (keyof Enquiry)[]) {
    let v = String(fd.get(key) ?? "").trim();
    if (key !== "message") v = v.replace(/[\r\n]+/g, " ");
    if (v.length > LIMITS[key]) return { error: `${key} is too long.` };
    if (REQUIRED.includes(key) && !v) return { error: `Please fill in your ${key}.` };
    data[key] = v;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return { error: "Please enter a valid email address." };
  return { data };
}
