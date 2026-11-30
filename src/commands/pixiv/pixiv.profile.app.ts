import { bot } from 'init/client';
import { BaseCommand, BaseSession } from 'kasumi.js';
import * as pixiv from './common'

class Profile extends BaseCommand {
    name = 'profile'; // 用于触发的文字
    description = 'Check user profile';
    async func(session: BaseSession) {
        if (pixiv.common.isBanned(session, this.name)) return;
        if (pixiv.common.isRateLimited(session, 5, this.name)) return;
        pixiv.common.logInvoke(`.pixiv ${this.name}`, session);
        pixiv.users.detail({
            id: session.author.id,
            identifyNum: session.author.identify_num,
            username: session.author.username,
            avatar: session.author.avatar
        }).then((res) => {
            return session.send([pixiv.cards.profile(res)]);
        }).catch((e) => {
            bot.logger.warn(e);
            return session.replyTemp([pixiv.cards.error(e.stack)]);
        });
    }
}

export const profile = new Profile();