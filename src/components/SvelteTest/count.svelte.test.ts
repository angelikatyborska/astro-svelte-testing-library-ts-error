import { describe, expect, it } from "vitest";

import { createCounter } from "./count.svelte";

describe("createCounter", () => {
  it("should initialize count to 100", () => {
    const counter = createCounter();
    expect(counter.count).toBe(100);
  });

  it("should increment the count", () => {
    const counter = createCounter();
    counter.increment();
    expect(counter.count).toBe(101);
  });

  it("should decrement the count", () => {
    const counter = createCounter();
    counter.decrement();
    expect(counter.count).toBe(99);
  });

  it("should handle multiple increments and decrements", () => {
    const counter = createCounter();
    counter.increment();
    counter.increment();
    counter.decrement();
    expect(counter.count).toBe(101);
  });
});
