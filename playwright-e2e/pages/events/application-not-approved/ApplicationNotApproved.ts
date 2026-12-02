import {BaseJourneyPage} from "../../BaseJourneyPage.ts";
import {Locator, Page} from "@playwright/test";

export class ApplicationNotApprovedPage extends BaseJourneyPage {
    // HEADERS
    private readonly applicationNotApprovedHeader: Locator;

    // TEXTBOXES
    private readonly andAfterTextbox: Locator;
    private readonly otherTextbox: Locator;

    // CHECKBOXES
    private readonly applicationShouldBeFixedCheckbox: Locator;
    private readonly ifOtherCheckbox: Locator;

    // DROPDOWNS
    private readonly judgeDropdown: Locator;

    public constructor(page: Page) {
        super(page);

        this.applicationNotApprovedHeader = page.getByRole('group', { name: 'Application Not Approved' })
            .getByRole('heading');

        this.andAfterTextbox = page.getByRole('textbox', { name: 'AND AFTER (Optional)' });
        this.otherTextbox = page.getByRole('textbox', { name: 'Other (please specify)' });

        this.applicationShouldBeFixedCheckbox = page.getByRole('checkbox',
            { name: 'Application should be fixed' });
        this.ifOtherCheckbox = page.getByRole('checkbox', { name: 'If other' });

        this.judgeDropdown = page.locator('#orderRefusalOnScreen_orderRefusalJudge');
    }

    async selectJudge(judge: string): Promise<void> {
        await this.judgeDropdown.selectOption({ label: judge });
    }

    async enterAndAfterDetails(text: string): Promise<void> {
        await this.andAfterTextbox.fill(text);
    }

    async enterOtherDetails(text: string): Promise<void> {
        await this.otherTextbox.fill(text);
    }

    async checkApplicationShouldBeFixed(): Promise<void> {
        await this.applicationShouldBeFixedCheckbox.check();
    }

    async checkIfOther(): Promise<void> {
        await this.ifOtherCheckbox.check();
    }

    async applicationNotApprovedHeaderIsVisible(): Promise<void> {
        await this.applicationNotApprovedHeader.isVisible();
    }
}