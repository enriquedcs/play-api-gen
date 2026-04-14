import { Browser, test as base } from '@playwright/test';
import { Actor } from '@testla/screenplay-playwright';
import { BrowseTheWeb } from '@testla/screenplay-playwright/web';
import { UseAPI } from '@testla/screenplay-playwright/api';

// Function to create an user actor with both Web browsing and API capabilities
const createUser = async (browser: Browser, actorName: string, username: string, password: string): Promise<Actor> => {
    const page = await browser.newPage();

    return Actor.named(actorName)
        .with('username', username)
        .with('password', password)
        .can(BrowseTheWeb.using(page))
};

// Define the types of actors
type Actors = {
    Andy: Actor;
};

// Define test fixtures for each actor
export const test = base.extend<Actors>({
    Andy: async ({ browser }, use) => {
        const Andy = await createUser(browser, 'Andy', `${process.env.ANDY_USER_NAME}`, `${process.env.ANDY_USER_PASSWORD}`);
        await use(Andy);
    },
});

// Export the expect function from the Playwright test library
export { expect } from '@playwright/test';
