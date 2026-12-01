import { describe, expect, it } from "vitest";
import { hashRouteUrl } from "./insights-url";

describe("hashRouteUrl", () => {
  it("promotes the hash route to the path", () => {
    expect(hashRouteUrl("https://esp-labs.example.com/#/lessons/R3")).toBe(
      "https://esp-labs.example.com/lessons/R3",
    );
  });

  it("keeps the route's query string", () => {
    expect(hashRouteUrl("https://esp-labs.example.com/#/lessons/R3?variant=v2")).toBe(
      "https://esp-labs.example.com/lessons/R3?variant=v2",
    );
  });

  it("maps the home route to the root", () => {
    expect(hashRouteUrl("https://esp-labs.example.com/#/")).toBe("https://esp-labs.example.com/");
  });

  it("leaves URLs without a hash route alone", () => {
    expect(hashRouteUrl("https://esp-labs.example.com/")).toBe("https://esp-labs.example.com/");
    expect(hashRouteUrl("https://esp-labs.example.com/#main")).toBe(
      "https://esp-labs.example.com/#main",
    );
  });

  it("returns something that is not a URL unchanged", () => {
    expect(hashRouteUrl("not a url")).toBe("not a url");
  });
});
