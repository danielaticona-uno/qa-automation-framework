import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { HeaderComponent } from '../components/HeaderComponent';
import { ProductDetailPage } from './ProductDetailPage';

/**
 * ProductsPage
 * ------------
 * CORRECTION LOG (why this file exists separately from HomePage):
 * Initial assumption was that the search box lived on the Home page ('/').
 * Live DOM verification against automationexercise.com/products showed the
 * search input (#search_product) and button (#submit_search) actually live
 * on the PRODUCTS page, not Home. This is exactly the kind of mistake that
 * only live verification (not memory/documentation) catches — recorded here
 * intentionally as part of the project's "Lessons Learned" log.
 */
export class ProductsPage extends BasePage {
  readonly header: HeaderComponent;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly allProductsHeading: Locator;
  readonly productItems: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.allProductsHeading = page.locator('h2:has-text("All Products")');
    this.productItems = page.locator('.features_items .product-image-wrapper');
    this.productNames = page.locator('.features_items .productinfo p');
  }

  async open(): Promise<void> {
    await this.goto('/products');
  }

  async searchProduct(term: string): Promise<void> {
    await this.fillText(this.searchInput, term);
    await this.clickElement(this.searchButton);
    // FIX (flakiness found via live test run): clicking search triggers a
    // page navigation/re-render on this site. Without waiting for the
    // network to settle, getProductCount() can run against the OLD (or
    // partially loaded) page and return 0 or a stale count. This is a
    // classic race condition — the click resolves before the resulting
    // content has actually rendered.
    await this.page.waitForLoadState('networkidle');
  }

  async getProductCount(): Promise<number> {
    return this.productItems.count();
  }

  async getAllProductNames(): Promise<string[]> {
    return this.productNames.allTextContents();
  }

  async goToFirstProductDetail(): Promise<ProductDetailPage> {
    const firstProductLink = this.page.locator('a[href*="/product_details/"]').first();
    await this.clickElement(firstProductLink);
    return new ProductDetailPage(this.page);
  }
}
