import { expect, type Locator, type Page } from '@playwright/test';
import { BaseJourneyPage } from '../../BaseJourneyPage.ts';
import { CommonActionsHelper } from '../../helpers/CommonActionsHelper.ts';

export interface ConsentedHearingDetails {
  readonly hearingType: string;
  readonly timeEstimate: string;
  readonly date: { year: string; month: string; day: string };
  readonly time: string;
  readonly region: string;
  readonly frc: string;
  readonly court: string;
  readonly additionalInformation: string;
}

export class ListForHearingPage extends BaseJourneyPage {
  private readonly commonActionsHelper: CommonActionsHelper;
  private readonly hearing: Locator;
  private readonly eventHeading: Locator;
  private readonly hearingsSectionHeading: Locator;
  private readonly addNewHearingButton: Locator;
  private readonly checkYourAnswersHeading: Locator;
  private readonly eventSummary: Locator;
  private readonly eventDescription: Locator;

  public constructor(page: Page, commonActionsHelper: CommonActionsHelper) {
    super(page);
    this.commonActionsHelper = commonActionsHelper;
    this.hearing = page.locator('#listForHearings');
    this.eventHeading = page.getByRole('heading', { level: 1, name: 'List for hearing', exact: true });
    this.hearingsSectionHeading = page.getByRole('heading', { name: 'List for hearings', exact: true });
    this.addNewHearingButton = page.getByRole('button', { name: 'Add new', exact: true });
    this.checkYourAnswersHeading = page.getByRole('heading', { name: 'Check your answers', exact: true });
    this.eventSummary = page.getByLabel('Event summary (optional)');
    this.eventDescription = page.getByLabel('Event description (optional)');
  }

  // The first page when no hearing is added: the empty List for hearings collection.
  async assertNoHearingPage(caseId: string): Promise<void> {
    await expect(this.eventHeading).toBeVisible();
    await expect(this.page.getByText(String(caseId).replace(/(\d{4})(?=\d)/g, '$1-'))).toBeVisible();
    await expect(this.hearingsSectionHeading).toBeVisible();
    await expect(this.addNewHearingButton).toBeVisible();
  }

  // Check your answers when no hearing is added: nothing to check, and the event summary is left empty.
  async assertEmptyCheckYourAnswers(): Promise<void> {
    await expect(this.eventHeading).toBeVisible();
    await expect(this.checkYourAnswersHeading).toBeVisible();
    await expect(this.eventSummary).toHaveValue('');
    await expect(this.eventDescription).toHaveValue('');
  }

  async addHearing(details: ConsentedHearingDetails): Promise<void> {
    await this.navigateAddNew();
    await this.selectOption('_hearingType', details.hearingType);
    await this.fillText('_hearingTimeEstimate', details.timeEstimate);
    await this.commonActionsHelper.enterDate(this.hearing, details.date);
    await this.fillText('_hearingTime', details.time);
    await this.selectOption('_regionList', details.region);
    await this.selectOption('_londonFRCList', details.frc);
    await this.selectOption('_cfcCourtList', details.court);
    await this.fillText('_additionalInformationAboutHearing', details.additionalInformation);

    const noOtherDocuments = this.hearing.locator('[id$="_promptForAnyDocument_No"]');
    await expect(noOtherDocuments).toBeVisible();
    await noOtherDocuments.check();
  }

  private async selectOption(idSuffix: string, label: string): Promise<void> {
    const select = this.hearing.locator(`select[id$="${idSuffix}"]`);

    await expect(select).toBeVisible();
    await select.selectOption({ label });
  }

  private async fillText(idSuffix: string, value: string): Promise<void> {
    const input = this.hearing.locator(`input[id$="${idSuffix}"]`);

    await expect(input).toBeVisible();
    await input.fill(value);
  }
}
