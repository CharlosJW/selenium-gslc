import { By, Key, until, WebDriver } from "selenium-webdriver";

// Page Object Model (POM) for the search page 
export class SearchPage {
  // Locator for search input (html attribute name="q")
  private searchBox = By.name("q");
  // Locator for main <body> element of the page
  private pageBody = By.tagName("body");

  // Inject driver and store it privately
  constructor(private driver: WebDriver) {}

  // Navigate to the given url and wait for 10 seconds until the search box located
  async open(url: string): Promise<void> {
    await this.driver.get(url);
    await this.driver.wait(until.elementLocated(this.searchBox), 10000);
  }

  // Locate the search input, send the text/query and then enter
  async searchFor(text: string): Promise<void> {
    const input = await this.driver.findElement(this.searchBox);
    await input.clear();
    await input.sendKeys(text, Key.RETURN);
  }

  // Locate the <body> element and return the visible text
  async getPageText(): Promise<string> {
    const body = await this.driver.findElement(this.pageBody);
    return body.getText();
  }
}