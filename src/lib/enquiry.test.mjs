// Run: npm test  (Node 23.6+ strips the TS types on import)
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseEnquiry } from "./enquiry.ts";

const form = (o) => {
  const fd = new FormData();
  for (const [k, v] of Object.entries(o)) fd.set(k, v);
  return fd;
};
const ok = { name: "Jane", email: "jane@acme.com", country: "USA", service: "SEO", message: "Hi\nthere" };

test("accepts a valid enquiry and keeps message newlines", () => {
  assert.equal(parseEnquiry(form(ok)).data.message, "Hi\nthere");
});

test("rejects missing required field and bad email", () => {
  assert.match(parseEnquiry(form({ ...ok, name: " " })).error, /name/);
  assert.match(parseEnquiry(form({ ...ok, email: "nope" })).error, /email/);
});

test("strips newlines from single-line fields (header injection)", () => {
  assert.equal(parseEnquiry(form({ ...ok, name: "Jane\r\nBcc: x@y.com" })).data.name, "Jane Bcc: x@y.com");
});

test("enforces length limits", () => {
  assert.match(parseEnquiry(form({ ...ok, message: "a".repeat(4001) })).error, /too long/);
});
