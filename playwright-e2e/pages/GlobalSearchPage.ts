import { type Locator, type Page, expect } from '@playwright/test';
import config from '../config/config.ts';

// What can be entered on the Manage Case "Search cases" form. Every field is
// optional, and the fields that are filled in must all match.
export type GlobalSearchCriteria = {
  caseReference?: string;
  otherReference?: string;
  name?: string;
  addressLine1?: string;
  postcode?: string;
  email?: string;
  // Option in the Services list, e.g. 'Divorce'. Left as 'All' when not set.
  service?: string;
};

export type GlobalSearchResult = {
  caseName: string;
  service: string;
  state: string;
  location: string;
};

// The cross-service global search at /search. Only staff with the
// GS_profile access profile (hmcts-admin, hmcts-ctsc, hmcts-judiciary,
// hmcts-legal-operations) can use it.
export class GlobalSearchPage {
  private readonly searchUrl: string;
  private readonly searchNavLink: Locator;
  private readonly searchHeading: Locator;
  private readonly resultsHeading: Locator;
  private readonly noResultsHeading: Locator;
  private readonly searchButton: Locator;

  public constructor(private readonly page: Page) {
    this.searchUrl = `${config.manageCaseBaseURL}/search`;
    this.searchNavLink = page
      .getByRole('navigation', { name: 'Primary navigation' })
      .getByRole('link', { name: 'Search', exact: true });
    this.searchHeading = page.getByRole('heading', { name: 'Search cases', level: 1 });
    this.resultsHeading = page.getByRole('heading', { name: 'Search results', level: 1 });
    this.noResultsHeading = page.getByRole('heading', { name: 'No results found', level: 1 });
    this.searchButton = page.getByRole('main').getByRole('button', { name: 'Search', exact: true });
  }

  async open(): Promise<void> {
    await expect(this.searchNavLink).toBeVisible();
    await this.searchNavLink.click();
    await expect(this.searchHeading).toBeVisible();
  }

  async search(criteria: GlobalSearchCriteria): Promise<void> {
    const main = this.page.getByRole('main');
    const fields: [keyof GlobalSearchCriteria, string][] = [
      ['caseReference', '16-digit case reference'],
      ['otherReference', 'Other reference'],
      ['name', 'Name'],
      ['addressLine1', 'First line of address'],
      ['postcode', 'Postcode'],
      ['email', 'Email address']
    ];
    for (const [key, label] of fields) {
      const value = criteria[key];
      if (value) {
        await main.getByRole('textbox', { name: label, exact: true }).fill(value);
      }
    }
    if (criteria.service) {
      await main.getByRole('combobox', { name: 'Services' }).selectOption({ label: criteria.service });
    }
    await this.searchButton.click();
    await expect(this.resultsHeading.or(this.noResultsHeading)).toBeVisible();
  }

  // A new case only shows in global search once it has been indexed, which
  // can take a minute, so the search is repeated until the case is listed.
  async searchUntilListed(criteria: GlobalSearchCriteria, caseId: string): Promise<void> {
    await expect(async () => {
      await this.page.goto(this.searchUrl);
      await expect(this.searchHeading).toBeVisible();
      await this.search(criteria);
      await expect(this.resultRow(caseId)).toBeVisible({ timeout: 5_000 });
    }).toPass({ timeout: 120_000, intervals: [5_000, 10_000] });
  }

  resultRow(caseId: string): Locator {
    return this.page.getByRole('main').getByRole('row').filter({ hasText: caseId });
  }

  async expectResult(caseId: string, expected: GlobalSearchResult): Promise<void> {
    const cells = this.resultRow(caseId).getByRole('cell');
    await expect(cells.nth(0)).toContainText(expected.caseName);
    await expect(cells.nth(0)).toContainText(caseId);
    await expect(cells.nth(1)).toHaveText(expected.service);
    await expect(cells.nth(2)).toHaveText(expected.state);
    await expect(cells.nth(3)).toHaveText(expected.location);
  }

  // Unique search data should give exactly one result.
  async expectOnlyResult(caseId: string): Promise<void> {
    await expect(this.page.getByRole('main').getByRole('link', { name: 'View', exact: true })).toHaveCount(1);
    await expect(this.resultRow(caseId)).toHaveCount(1);
  }

  async expectNoResults(): Promise<void> {
    await expect(this.noResultsHeading).toBeVisible();
    await expect(this.page).toHaveURL(/\/search\/noresults/);
  }

  async viewCase(caseId: string): Promise<void> {
    await this.resultRow(caseId).getByRole('link', { name: 'View', exact: true }).click();
    await expect(this.page).toHaveURL(new RegExp(`/cases/case-details/.*${caseId}`));
  }

  // Users without GS_profile (e.g. solicitors) get no Search link, and going
  // to /search sends them back to their case list.
  async expectSearchNotAvailable(): Promise<void> {
    await expect(this.page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible();
    await expect(this.searchNavLink).toHaveCount(0);
    await this.page.goto(this.searchUrl);
    await expect(this.page).toHaveURL(/\/cases(?:[/?#]|$)/);
    await expect(this.searchHeading).toHaveCount(0);
  }
}
