import { BaseCommand, BaseSession } from 'kasumi.js';
import * as pixiv from './common'

class Credit extends BaseCommand {
    name = 'credit'; // 用于触发的文字
    description = 'Credits';
    async func(session: BaseSession) {
        pixiv.common.logInvoke(`.pixiv ${this.name}`, session);
        return session.send([await pixiv.cards.credit(1)]);
    }
}

export const credit = new Credit();