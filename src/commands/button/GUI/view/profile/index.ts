import { bot } from 'init/client';
import { ButtonClickedEvent } from 'kasumi.js';
import * as pixiv from 'commands/pixiv/common'
export default async function (event: ButtonClickedEvent, action: string[], data: any) {
    pixiv.users.detail({
        id: event.author.id,
        identifyNum: event.author.identify_num,
        username: event.author.username,
        avatar: event.author.avatar
    }).then((res) => {
        bot.API.message.update(event.targetMsgId, pixiv.cards.profile(res)
            .addModule(pixiv.cards.GUI.returnButton([{ action: "GUI.view.main" }])),
            undefined, event.authorId);
    }).catch((e) => {
        bot.logger.warn(e);
        bot.API.message.update(event.targetMsgId, pixiv.cards.error(e.stack), undefined, event.authorId);
    });
}