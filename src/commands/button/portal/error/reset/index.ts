import { bot } from 'init/client';
import { ButtonClickedEvent } from 'kasumi.js';
export default async function (event: ButtonClickedEvent, action: string[], data: any) {
    const { err, data: message } = await bot.API.message.view(event.targetMsgId);
    if (err) return bot.logger.error(err);
    const res = await bot.API.message.update(event.targetMsgId, message.content, undefined, event.authorId);
    if (res.err) bot.logger.error(res.err);
}