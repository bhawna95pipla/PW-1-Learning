import{test, expect} from '@playwright/test';

test('Website Page', async ({ page }) => {

      console.log('Configured Base URL:',
        test.info().project.use.baseURL
    );

    await page.goto("/docs");
    await page.waitForTimeout(2000);

    console.log('Actual Website URL:',
        page.url()
    );


});