import { browser, $ } from "@wdio/globals";

describe("LambdaTest Playground Pagination Test", () => {
  before(async () => {
    // Visit the LambdaTest Playground E-Commerce Store
    await browser.url("https://ecommerce-playground.lambdatest.io/");
  });

  it("Navigate to Laptop product listing and click next page", async () => {
    // Go to the laptop product listing page
    const laptopCategory = await $("//h4[normalize-space()='Laptops']");
    await laptopCategory.click();

    // Wait for the product listing page to load
    const productListUrl = await browser.getUrl();
    expect(productListUrl).toContain("route=product/category&path=18");

    // Identify the current active page number
    const activePageEl = await $("//li[@class='active page-item']");
    const currentPageText = await activePageEl.getText();
    const currentPage = parseInt(currentPageText.trim());

    console.log("Current active page is:", currentPage);

    // Click the next page using following-sibling
    const nextPage = await $(
      "//li[@class='active page-item']/following-sibling::li[1]/a"
    );
    await nextPage.click();

    // Verify that page has navigated to next page
    const newProductListUrl = await browser.getUrl();
    expect(newProductListUrl).toContain(`page=${currentPage + 1}`);
  });
});
