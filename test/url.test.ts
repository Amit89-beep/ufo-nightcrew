import { describe, expect, test } from "vitest";
import { $URL, createURL } from "../src/url";

describe("$URL", () => {
  test("constructor with string", () => {
    const url = new $URL("https://user:pass@example.com:8080/path?query=1#hash");
    expect(url.protocol).toBe("https:");
    expect(url.host).toBe("example.com:8080");
    expect(url.auth).toBe("user:pass");
    expect(url.pathname).toBe("/path");
    expect(url.query).toEqual({ query: "1" });
    expect(url.hash).toBe("#hash");
  });

  test("createURL factory function", () => {
    const url = createURL("https://example.com");
    expect(url).toBeInstanceOf($URL);
    expect(url.href).toBe("https://example.com");
  });

  test("getters", () => {
    const url = new $URL("https://user:pass@example.com:8080/path");
    expect(url.hostname).toBe("example.com");
    expect(url.port).toBe("8080");
    expect(url.username).toBe("user");
    expect(url.password).toBe("pass");
    expect(url.origin).toBe("https://example.com:8080");
  });

  test("search/searchParams", () => {
    const url = new $URL("https://example.com/?a=1&b=2");
    expect(url.search).toBe("?a=1&b=2");
    const params = url.searchParams;
    expect(params.get("a")).toBe("1");
    expect(params.get("b")).toBe("2");
  });

  test("append", () => {
    const url = new $URL("https://example.com/base");
    const part = new $URL("/path?q=1#hash");
    url.append(part);
    expect(url.pathname).toBe("/base/path");
    expect(url.query).toEqual({ q: "1" });
    expect(url.hash).toBe("#hash");
  });

  test("append error with protocol", () => {
    const url = new $URL("https://example.com/");
    const part = new $URL("https://other.com/");
    expect(() => url.append(part)).toThrow("Cannot append a URL with protocol");
  });

  test("constructor type error", () => {
    // @ts-expect-error
    expect(() => new $URL(123)).toThrow(TypeError);
  });
});
