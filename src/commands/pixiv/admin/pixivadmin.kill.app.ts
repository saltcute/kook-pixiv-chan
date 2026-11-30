import { BaseCommand, BaseSession } from 'kasumi.js';
import * as pixivadmin from './common';

class Kill extends BaseCommand {
    name = 'kill'; // 用于触发的文字
    description = 'Kill';
    async func(session: BaseSession) {
        if (!pixivadmin.common.isAdmin(session.authorId)) {
            return session.reply("You do not have the permission to use this command")
        }
        process.exit(0);
    }
}

export const kill = new Kill();


