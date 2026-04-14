import { Actor, Task } from '@testla/screenplay-playwright';
import { Navigate, Wait } from '@testla/screenplay-playwright/web';

export class Do extends Task {
    private constructor() {
        super();
    }

    public async performAs(actor: Actor): Promise<any> {
        return actor.attemptsTo(
            Navigate.to('/'),
            Wait.forLoadState('networkidle'),
        );
    }

    public static something(): Do {
        return new Do();
    }
}
