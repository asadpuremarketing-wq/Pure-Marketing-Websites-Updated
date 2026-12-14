import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { CORE_SERVICES, getService, SERVICE_FORM_OPTIONS } from "../lib/services.ts";

describe("CORE_SERVICES", () => {
  it("offers exactly the three core services", () => {
    assert.deepEqual(
      CORE_SERVICES.map((s) => s.slug),
      ["lead-generation", "social-media-management", "ai-automation"],
    );
  });
  it("has one flagship service: lead generation", () => {
    const flagships = CORE_SERVICES.filter((s) => "flagship" in s && s.flagship);
    assert.deepEqual(flagships.map((s) => s.slug), ["lead-generation"]);
  });
  it("links every service to its own page", () => {
    for (const s of CORE_SERVICES) assert.equal(s.href, `/services/${s.slug}`);
  });
  it("never mentions prices", () => {
    assert.doesNotMatch(JSON.stringify(CORE_SERVICES), /\$\s?\d/);
  });
  it("looks services up by slug", () => {
    assert.equal(getService("ai-automation")?.slug, "ai-automation");
  });
  it("offers every service in the contact form", () => {
    const values = SERVICE_FORM_OPTIONS.map((o) => o.value);
    for (const s of CORE_SERVICES) assert.ok(values.includes(s.formValue), s.formValue);
  });
});
