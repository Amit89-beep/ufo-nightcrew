import { describe, expect, test } from "vitest";
import { parseQuery, stringifyQuery } from "../src/query";

describe("parseQuery", () => {
  test("parses a simple query string", () => {
    expect(parseQuery("?foo=bar&baz=qux")).toEqual({ foo: "bar", baz: "qux" });
  });

  test("parses a query string without leading ?", () => {
    expect(parseQuery("foo=bar&baz=qux")).toEqual({ foo: "bar", baz: "qux" });
  });

  test("handles arrays", () => {
    expect(parseQuery("tags=javascript&tags=web&tags=dev")).toEqual({
      tags: ["javascript", "web", "dev"],
    });
  });

  test("handles empty values", () => {
    expect(parseQuery("foo=&bar=")).toEqual({ foo: "", bar: "" });
  });

  test("handles keys without values", () => {
    expect(parseQuery("foo&bar")).toEqual({ foo: "", bar: "" });
  });

  test("ignores __proto__ and constructor", () => {
    expect(parseQuery("foo=bar&__proto__=polluted&constructor=polluted")).toEqual({
      foo: "bar",
    });
  });

  test("handles empty string", () => {
    expect(parseQuery("")).toEqual({});
  });

  test("handles single key-value", () => {
    expect(parseQuery("foo=bar")).toEqual({ foo: "bar" });
  });
});

describe("stringifyQuery", () => {
  test("stringifies a simple object", () => {
    expect(stringifyQuery({ foo: "bar", baz: "qux" })).toBe("foo=bar&baz=qux");
  });

  test("stringifies an object with arrays", () => {
    expect(stringifyQuery({ tags: ["javascript", "web", "dev"] })).toBe(
      "tags=javascript&tags=web&tags=dev",
    );
  });

  test("ignores undefined values", () => {
    expect(stringifyQuery({ foo: "bar", baz: undefined })).toBe("foo=bar");
  });

  test("handles numbers and booleans", () => {
    expect(stringifyQuery({ foo: 1, bar: true })).toBe("foo=1&bar=true");
  });

  test("handles null values", () => {
    // null is treated as falsy, so it returns only the key
    expect(stringifyQuery({ foo: null })).toBe("foo");
  });
});
