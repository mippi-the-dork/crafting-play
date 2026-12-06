import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

function runTemplate(name, context) {
  const template = readFileSync(new URL(`../site/_includes/components/${name}.njk`, import.meta.url), "utf8");
  runInNewContext(template.replace(/^<script>\s*|\s*<\/script>\s*$/g, ""), context);
}

function element(attributes = {}) {
  const attrs = new Map(Object.entries(attributes));
  const listeners = {};
  return {
    attrs, listeners,
    setAttribute: (key, value) => attrs.set(key, String(value)),
    getAttribute: key => attrs.get(key) ?? null,
    removeAttribute: key => attrs.delete(key),
    addEventListener: (key, fn) => { listeners[key] = fn; },
    set tabIndex(value) { attrs.set("tabindex", String(value)); },
    get tabIndex() { return Number(attrs.get("tabindex") ?? -1); }
  };
}

describe("article reading layout", () => {
  it("makes only overflowing regions keyboard reachable and restores original semantics", () => {
    const table = { ...element(), clientWidth: 300, scrollWidth: 500, matches: value => value === ".table-wrapper" };
    const eq = { ...element({ role: "math", "aria-label": "Original equation" }), clientWidth: 300, scrollWidth: 300, matches: () => false };
    const code = { ...element(), clientWidth: 0, scrollWidth: 500, matches: value => value === "pre" };
    // Object spread does not keep property accessors; preserve a realistic tabindex setter.
    for (const area of [table, eq, code]) Object.defineProperty(area, "tabIndex", {
      set: value => area.setAttribute("tabindex", value), get: () => Number(area.getAttribute("tabindex") ?? -1)
    });
    let init;
    const listeners = {};
    const context = {
      document: { querySelector: () => ({ querySelectorAll: () => [table, eq, code] }), addEventListener: (_, f) => { init = f; } },
      window: { addEventListener: (k, f) => { listeners[k] = f; } }
    };
    runTemplate("readingLayout", context); init();
    expect(table.tabIndex).toBe(0);
    expect(table.getAttribute("aria-label")).toBe("Scrollable table");
    expect(eq.getAttribute("role")).toBe("math");
    expect(eq.tabIndex).toBe(-1);
    expect(code.getAttribute("tabindex")).toBeNull();
    code.clientWidth = 300; listeners["cp-callout-changed"]();
    expect(code.getAttribute("aria-label")).toBe("Scrollable code or template");
    code.clientWidth = 0; listeners["cp-callout-changed"]();
    expect(code.getAttribute("tabindex")).toBeNull();
    eq.scrollWidth = 400; listeners.resize();
    expect(eq.tabIndex).toBe(0);
    expect(eq.getAttribute("aria-label")).toBe("Scrollable equation");
    table.scrollWidth = 300; eq.scrollWidth = 300; listeners.resize();
    expect(table.getAttribute("tabindex")).toBeNull();
    expect(table.getAttribute("role")).toBeNull();
    expect(eq.getAttribute("role")).toBe("math");
    expect(eq.getAttribute("aria-label")).toBe("Original equation");
  });

  it("supports click, Enter and Space without requiring the icon library", () => {
    const title = element(), content = { id: "" };
    const classes = new Set(["is-collapsed"]);
    const callout = {
      querySelector: key => key === ".callout-title" ? title : content,
      classList: { contains: key => classes.has(key), toggle: key => classes.has(key) ? classes.delete(key) : classes.add(key) }
    };
    let load;
    runTemplate("calloutScript", {
      window: { addEventListener: (_, fn) => { load = fn; }, dispatchEvent() {} },
      Event: class {},
      document: { querySelectorAll: () => [callout] },
      getComputedStyle: () => ({ getPropertyValue: () => "" })
    });
    load();
    expect(title.getAttribute("role")).toBe("button");
    expect(title.getAttribute("aria-controls")).toBe(content.id);
    expect(title.getAttribute("aria-expanded")).toBe("false");
    title.listeners.click();
    expect(title.getAttribute("aria-expanded")).toBe("true");
    let prevented = false;
    title.listeners.keydown({ key: "Enter", preventDefault: () => { prevented = true; } });
    expect(prevented).toBe(true);
    expect(title.getAttribute("aria-expanded")).toBe("false");
    title.listeners.keydown({ key: " ", preventDefault() {} });
    expect(title.getAttribute("aria-expanded")).toBe("true");
    title.listeners.keydown({ key: " ", repeat: true, preventDefault() {} });
    expect(title.getAttribute("aria-expanded")).toBe("true");
    title.listeners.keydown({ key: "Tab", preventDefault() { throw Error("Tab should not be trapped"); } });
    expect(title.getAttribute("aria-expanded")).toBe("true");
  });
});
