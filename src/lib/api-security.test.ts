import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";
import { checkRateLimit, isSameOrigin, readJsonBody } from "./api-security";
import { resolveUnitPrice } from "./checkout-pricing";
import { generateOrderNumber } from "./order-number";

test("same-origin checks reject missing and foreign origins", () => {
  const sameOrigin = new Request("https://shop.example/api", {
    method: "POST",
    headers: { host: "shop.example", origin: "https://shop.example" },
  });
  const foreignOrigin = new Request("https://shop.example/api", {
    method: "POST",
    headers: { host: "shop.example", origin: "https://attacker.example" },
  });
  const missingOrigin = new Request("https://shop.example/api", {
    method: "POST",
    headers: { host: "shop.example" },
  });

  assert.equal(isSameOrigin(sameOrigin), true);
  assert.equal(isSameOrigin(foreignOrigin), false);
  assert.equal(isSameOrigin(missingOrigin), false);
});

test("JSON body reader rejects incorrect media types, oversized and invalid bodies", async () => {
  const wrongType = new Request("https://shop.example/api", {
    method: "POST",
    headers: { "content-type": "text/plain" },
    body: "{}",
  });
  const oversized = new Request("https://shop.example/api", {
    method: "POST",
    headers: { "content-type": "application/json", "content-length": "100" },
    body: "{}",
  });
  const oversizedStream = new Request("https://shop.example/api", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{\"value\":\"too large\"}",
  });
  const invalidJson = new Request("https://shop.example/api", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{invalid",
  });

  assert.equal((await readJsonBody(wrongType, 32)).ok, false);
  assert.equal((await readJsonBody(oversized, 32)).ok, false);
  assert.equal((await readJsonBody(oversizedStream, 4)).ok, false);
  assert.equal((await readJsonBody(invalidJson, 32)).ok, false);
});

test("mutation rate limit blocks requests after the configured threshold", () => {
  const ip = randomUUID();
  const request = new Request("https://shop.example/api", {
    headers: { "x-real-ip": ip },
  });

  assert.equal(checkRateLimit(request, "test", 2, 60_000).allowed, true);
  assert.equal(checkRateLimit(request, "test", 2, 60_000).allowed, true);
  assert.equal(checkRateLimit(request, "test", 2, 60_000).allowed, false);
});

test("order numbers are high-entropy URL-safe bearer identifiers", () => {
  const first = generateOrderNumber();
  const second = generateOrderNumber();

  assert.match(first, /^ZV-[A-F0-9]{32}$/);
  assert.notEqual(first, second);
});

test("variant pricing accepts one catalog choice per group only", () => {
  const options = [
    {
      label: "Fabric",
      choices: [
        { name: "Oat", priceDelta: 0 },
        { name: "Clay", priceDelta: 4_000 },
      ],
    },
    {
      label: "Leg finish",
      choices: [
        { name: "Natural Ash", priceDelta: 0 },
        { name: "Smoked Oak", priceDelta: 6_000 },
      ],
    },
  ];

  assert.equal(resolveUnitPrice(10_000, options, "Clay · Smoked Oak"), 20_000);
  assert.equal(resolveUnitPrice(10_000, options, "Oat · Natural Ash · free"), null);
  assert.equal(resolveUnitPrice(10_000, options, "unknown · Natural Ash"), null);
});