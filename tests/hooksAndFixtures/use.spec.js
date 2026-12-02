import {test,expect} from '@playwright/test';

test.use({

    baseURL : 'https://demoqa.com/',
    
});

test('Website Two Page', async ({ page }) => {

    await page.goto('/');
    await expect(page).toHaveTitle("demosite");
});


test.describe('Desktop tests', () => {

    test.use({
        viewport: {
            width: 1280,
            height: 720
        }
    });

    test('Desktop homepage', async ({ page }) => {

        await page.goto('https://google.com');

    });

});