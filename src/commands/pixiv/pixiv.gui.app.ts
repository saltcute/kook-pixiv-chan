import { BaseCommand, BaseSession } from 'kasumi.js';
import * as pixiv from './common'
import { cards } from './common';

class GUI extends BaseCommand {
    name = 'gui'; // 用于触发的文字
    description = 'Pixiv Chan GUI interface';
    async func(session: BaseSession) {
        pixiv.common.logInvoke(`.pixiv ${this.name}`, session);
        session.send(pixiv.cards.GUI.main());
    }
}

export const gui = new GUI();