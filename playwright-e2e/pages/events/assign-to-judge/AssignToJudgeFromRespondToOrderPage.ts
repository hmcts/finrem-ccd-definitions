import { type Locator, type Page, expect } from '@playwright/test';
import { BaseJourneyPage } from '../../BaseJourneyPage';
import { CommonActionsHelper } from '../../helpers/CommonActionsHelper';
import { DateHelper } from '../../../data-utils/DateHelper';

export type AssignToJudgeDetails = {
  reason: string;
  judge: string;
  text: string;
};

export class AssignToJudgeFromRespondToOrderPage extends BaseJourneyPage {
  private readonly reasonSelect: Locator;
  private readonly judgeSelect: Locator;
  private readonly assignDate: Locator;
  private readonly assignText: Locator;
  private readonly commonActionsHelper: CommonActionsHelper;

  public constructor(page: Page, commonActionsHelper: CommonActionsHelper) {
    super(page);
    this.commonActionsHelper = commonActionsHelper;
    this.reasonSelect = page.locator('#assignedToJudgeReason');
    this.judgeSelect = page.locator('#assignedToJudge');
    this.assignDate = page.locator('#referToJudgeDateFromRespondToOrder');
    this.assignText = page.locator('#referToJudgeTextFromRespondToOrder');
  }

  async assignToJudge({ reason, judge, text }: AssignToJudgeDetails): Promise<void> {
    await expect(this.reasonSelect).toBeVisible();
    await this.reasonSelect.selectOption({ label: reason });
    await this.judgeSelect.selectOption({ label: judge });
    const [year, month, day] = DateHelper.getCurrentDate().split('-');
    await this.commonActionsHelper.enterDate(this.assignDate, { year, month, day });
    await this.assignText.fill(text);
  }
}
