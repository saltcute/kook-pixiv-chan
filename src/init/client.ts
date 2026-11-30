import Kasumi, { BaseCommand, BaseSession, Type } from 'kasumi.js';
import bunyan from 'bunyan';
import auth from '../configs/auth';

var kasumiConfig: Type.KasumiConfig;

if (auth.useWebHook) {
    kasumiConfig = {
        type: 'webhook',
        token: auth.khltoken,
        verifyToken: auth.khlverifytoken,
        encryptKey: auth.khlkey,
        port: auth.khlport,
    }
} else {
    kasumiConfig = {
        type: 'websocket',
        vendor: "builtin",
        disableSnOrderCheck: true,
        token: auth.khltoken,
    }
}

/**
 * Configuration comes solely from `configs/auth.ts`;
 * do not let kasumi pick up environment variables or a config file.
 */
export const bot = new Kasumi(kasumiConfig, false, false);

/**
 * Application logger. Streams are attached in `src/index.ts`
 * according to the command line flags, as they were with kbotify.
 */
bot.logger = bunyan.createLogger({ name: "kook-pixiv-chan", streams: [] });

/**
 * Menus send their own cards (see `init/menu.ts`),
 * disable kasumi's auto-generated command list.
 */
bot.config.set("kasumi::middleware.commandMenu.enable", false);

/**
 * kbotify recognized `.` and `。` as command prefixes
 */
bot.plugin.removePrefix("/", "!");
bot.plugin.addPrefix("。");

/**
 * Register root-level aliases for a command that lives inside a menu.
 *
 * `bot.plugin.addAlias` would also register the command under its own name at the root
 * (e.g. `.top`), which kbotify's `bot.addAlias` never did,
 * so the aliases point to a forwarding command instead.
 */
export function addRootAlias(command: BaseCommand, ...aliases: string[]) {
    const [first, ...rest] = aliases;
    if (!first) return;
    class Alias extends BaseCommand {
        name = first;
        description = command.description;
        async func(session: BaseSession) {
            return command.exec(session);
        }
    }
    const alias = new Alias();
    bot.plugin.addCommand(alias);
    if (rest.length) bot.plugin.addAlias(alias, ...rest);
}
