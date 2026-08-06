import assert from "node:assert/strict";
import test from "node:test";
import { copy, getPage, isLocale, locales, publicPaths } from "../src/i18n";

test("every public route has meaningful content in every supported locale", () => {
  for (const path of publicPaths) {
    const page = getPage(path);
    for (const locale of locales) {
      assert.ok(page.title[locale].trim().length > 3, `${path}:${locale} title`);
      assert.ok(page.lead[locale].trim().length > 20, `${path}:${locale} lead`);
      assert.ok(page.sections.length > 0, `${path}:${locale} sections`);
    }
  }
});

test("locale helpers accept only configured locales and primary CTAs are translated", () => {
  assert.equal(isLocale("en"), true);
  assert.equal(isLocale("de"), false);
  for (const locale of locales) assert.ok(copy[locale].cta.consultation.length > 5);
});
