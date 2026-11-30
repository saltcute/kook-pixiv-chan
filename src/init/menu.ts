import { BaseCommand, BaseMenu, BaseSession } from 'kasumi.js';
import { Card } from './card';

/**
 * A menu that replies with a custom card when invoked without a sub-command,
 * matching kbotify's `MenuCommand` with `useCardMenu = true`.
 */
export abstract class CardMenu extends BaseMenu {
    abstract menu: Card;

    constructor(...commands: Array<BaseMenu | BaseCommand>) {
        super(...commands);
        this.use(async (session: BaseSession, commands: BaseCommand[]) => {
            // Only act when this menu itself is the resolved target, not one of its sub-commands
            if (commands.at(-1) !== this) return true;
            if (!session.args.length) {
                await session.send(this.menu);
            } else {
                await session.reply(`未找到对应命令。如需查看菜单请发送\`.${this.name}\``);
            }
            return false;
        });
    }
}
