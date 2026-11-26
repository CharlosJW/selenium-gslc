import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { Browser, Builder, until, WebDriver } from "selenium-webdriver";
import { SearchPage } from "../pages/SearchPage.js";

describe("Search test", () => {
  let driver: WebDriver;
  let searchPage: SearchPage;

  beforeEach(async () => {
    driver = await new Builder().forBrowser(Browser.EDGE).build();
    searchPage = new SearchPage(driver);
    await searchPage.open("https://search.brave.com/");
  });

  afterEach(async () => {
    await driver.quit();
  });

  it("checks that the searched word appears on the page", async () => {
    const word = "TypeScript";
    await searchPage.searchFor(word);

    await driver.wait(async () => {
      const text = await searchPage.getPageText();
      return text.toLowerCase().includes(word.toLowerCase());
    }, 10000);

    const text = await searchPage.getPageText();
    assert.ok(text.toLowerCase().includes(word.toLowerCase()));
  });
});