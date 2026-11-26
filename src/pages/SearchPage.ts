import { By, Key, until, WebDriver } from "selenium-webdriver";

export class SearchPage {
  private searchBox = By.name("q");
  private pageBody = By.tagName("body");

  constructor(private driver: WebDriver) {}

  async open(url: string): Promise<void> {
    await this.driver.get(url);
    await this.driver.wait(until.elementLocated(this.searchBox), 10000);
  }

  async searchFor(text: string): Promise<void> {
    const input = await this.driver.findElement(this.searchBox);
    await input.clear();
    await input.sendKeys(text, Key.RETURN);
  }

  async getPageText(): Promise<string> {
    const body = await this.driver.findElement(this.pageBody);
    return body.getText();
  }
}