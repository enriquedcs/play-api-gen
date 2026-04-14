import { test } from '@playwright/test';
import { Actor } from '@testla/screenplay';
import { BrowseTheWeb, Navigate, Type, Click, Wait } from '@testla/screenplay-playwright/web';

test('SauceDemo Login', async ({ page }) => {
    const anton = Actor.named('Anton').can(BrowseTheWeb.using(page));

    await anton.attemptsTo(
        Navigate.to('https://www.saucedemo.com'),
        Type.in('#user-name', 'standard_user'),
        Type.in('#password', 'secret_sauce'),
        Click.on('#login-button'),
        // Simple check: Wait for the product list to appear
        Wait.forSelector('.inventory_list')
    );
});