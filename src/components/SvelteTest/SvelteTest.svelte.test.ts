// @vitest-environment happy-dom
import { fireEvent, render } from "@testing-library/svelte";
import { describe, expect, it } from "vitest";

import SvelteTest from "./SvelteTest.svelte";

describe("SvelteTest component", () => {
  it("renders with initial count", () => {
    const { queryByText } = render(SvelteTest);
    expect(queryByText("Count: 100")).toBeTruthy();
  });

  it("increments the count when Increment button is clicked", async () => {
    const { getByText, queryByText } = render(SvelteTest);
    const incrementButton = getByText("Increment");
    await fireEvent.click(incrementButton);
    expect(queryByText("Count: 101")).toBeTruthy();
  });

  it("decrements the count when Decrement button is clicked", async () => {
    const { getByText, queryByText } = render(SvelteTest);
    const decrementButton = getByText("Decrement");
    await fireEvent.click(decrementButton);
    expect(queryByText("Count: 99")).toBeTruthy();
  });
});
