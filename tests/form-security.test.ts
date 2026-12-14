import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  clean,
  clientIp,
  escapeHtml,
  HONEYPOT_FIELD,
  isValidEmail,
  isValidPhone,
  looksLikeBot,
  MIN_FILL_MS,
  rateLimit,
} from "../lib/form-security.ts";

describe("escapeHtml", () => {
  it("escapes HTML special characters", () => {
    assert.equal(
      escapeHtml(`<script>alert("x")</script>&'`),
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;&amp;&#39;",
    );
  });
  it("handles null, undefined and numbers", () => {
    assert.equal(escapeHtml(null), "");
    assert.equal(escapeHtml(undefined), "");
    assert.equal(escapeHtml(42), "42");
  });
});

describe("clean", () => {
  it("trims and caps length", () => {
    assert.equal(clean("  hello  "), "hello");
    assert.equal(clean("abcdef", 3), "abc");
  });
  it("returns an empty string for non-strings", () => {
    assert.equal(clean(123), "");
    assert.equal(clean({}), "");
    assert.equal(clean(undefined), "");
  });
});

describe("isValidEmail", () => {
  it("accepts normal addresses", () => {
    for (const e of ["a@b.co", "first.last+tag@example.ca"]) assert.equal(isValidEmail(e), true, e);
  });
  it("rejects malformed addresses", () => {
    for (const e of ["", "no-at-sign", "a@b", "a b@c.com", "<x>@y.com", `${"a".repeat(250)}@b.com`]) {
      assert.equal(isValidEmail(e), false, e);
    }
  });
});

describe("isValidPhone", () => {
  it("accepts common formats", () => {
    for (const p of ["905-555-0123", "+1 (905) 555-0123", "9055550123"]) assert.equal(isValidPhone(p), true, p);
  });
  it("rejects junk", () => {
    for (const p of ["", "12345", "call me", "905-555-0123<script>", "1".repeat(25)]) {
      assert.equal(isValidPhone(p), false, p);
    }
  });
});

describe("looksLikeBot", () => {
  const old = Date.now() - MIN_FILL_MS - 1000;
  it("flags a filled honeypot", () => {
    assert.equal(looksLikeBot({ [HONEYPOT_FIELD]: "http://spam", startedAt: old }), true);
  });
  it("flags submissions faster than the minimum fill time", () => {
    assert.equal(looksLikeBot({ startedAt: Date.now() }), true);
  });
  it("lets a normal submission through", () => {
    assert.equal(looksLikeBot({ startedAt: old }), false);
    assert.equal(looksLikeBot({}), false);
  });
});

describe("rateLimit", () => {
  it("allows up to the limit, then blocks until the window passes", () => {
    const key = `test:${Math.random()}`;
    const t = 1_000_000;
    for (let i = 0; i < 3; i++) assert.equal(rateLimit(key, 3, 1000, t + i), true);
    assert.equal(rateLimit(key, 3, 1000, t + 10), false);
    assert.equal(rateLimit(key, 3, 1000, t + 2000), true);
  });
  it("tracks keys independently", () => {
    const t = 5_000_000;
    assert.equal(rateLimit(`a:${t}`, 1, 1000, t), true);
    assert.equal(rateLimit(`b:${t}`, 1, 1000, t), true);
    assert.equal(rateLimit(`a:${t}`, 1, 1000, t), false);
  });
});

describe("clientIp", () => {
  it("uses the first x-forwarded-for address", () => {
    assert.equal(clientIp(new Headers({ "x-forwarded-for": "1.2.3.4, 5.6.7.8" })), "1.2.3.4");
  });
  it("falls back to x-real-ip, then unknown", () => {
    assert.equal(clientIp(new Headers({ "x-real-ip": "9.9.9.9" })), "9.9.9.9");
    assert.equal(clientIp(new Headers()), "unknown");
  });
});
