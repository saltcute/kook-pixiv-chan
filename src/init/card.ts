import { Card as KasumiCard } from 'kasumi.js';
import { Theme as ThemeEnum, Size as SizeEnum } from 'kasumi.js/dist/card/type';

type Theme = `${ThemeEnum}`;
type Size = `${SizeEnum}`;

/**
 * kasumi.js `Card` that also accepts the plain JSON card / module objects
 * and string themes / sizes used throughout this project.
 *
 * kasumi types modules with string enums, so object literals such as
 * `{ type: "context", ... }` are rejected by the compiler even though
 * they produce exactly the same card JSON.
 */
export class Card extends KasumiCard {
    constructor(card?: string | object | object[]) {
        super(card as any);
    }
    setTheme(theme: Theme | ThemeEnum) {
        return super.setTheme(theme as ThemeEnum);
    }
    setSize(size: Size | SizeEnum) {
        return super.setSize(size as SizeEnum);
    }
    addModule(module: object) {
        return super.addModule(module as any);
    }
}

export type CardObject = ReturnType<KasumiCard["toJSON"]>;
