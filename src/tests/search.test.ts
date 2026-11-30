import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { Browser, Builder, until, WebDriver } from "selenium-webdriver";
import { SearchPage } from "../pages/SearchPage.js";

// Creating a test suite for Search Test
describe("Search test", () => {
  // shared driver for this test suite
  let driver: WebDriver;
  // Page Object of the search page used in this test suite 
  let searchPage: SearchPage;

  // run before each test, launch the browser (EDGE here), initialize the searchPage and open the browser (Brave here)
  beforeEach(async () => { 
    driver = await new Builder().forBrowser(Browser.EDGE).build();
    searchPage = new SearchPage(driver);
    await searchPage.open("https://search.brave.com/");
  });

  // run after each test to close the browser and end this test suite
  afterEach(async () => {
    await driver.quit();
  });

  // Define a test case to verify that the query shows up in the searched page
  it("checks that the searched word appears on the page", async () => {
    // Define the word being searched
    const word = "TypeScript";
    // Type the search query and enter
    await searchPage.searchFor(word);

    // every short interval for 10 seconds, it polls case-insensitive word that appears in the <body> text
    await driver.wait(async () => {
      const text = await searchPage.getPageText();
      return text.toLowerCase().includes(word.toLowerCase());
    }, 10000);

    // Read the final page text and assert it contains the searched word/query
    const text = await searchPage.getPageText();
    assert.ok(text.toLowerCase().includes(word.toLowerCase()));
  });
});