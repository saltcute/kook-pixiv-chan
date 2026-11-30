import { Card } from 'init/card';
import { CardMenu } from 'init/menu';
import { notice } from './pixivadmin.notice.app';
import { detection } from './pixivadmin.detection.app';
import { ban } from './pixivadmin.ban.app';
import { kill } from './pixivadmin.kill.app';
import { ping } from './pixivadmin.ping.app';

class PixivAdminMenu extends CardMenu {
    name = 'pixivadmin';
    description = 'Pixiv';
    menu = new Card({
        "type": "card",
        "theme": "warning",
        "size": "lg",
        "modules": [
            {
                "type": "header",
                "text": {
                    "type": "plain-text",
                    "content": "Pixivadmin Commands"
                }
            },
            {
                "type": "divider"
            },
            {
                "type": "section",
                "text": {
                    "type": "kmarkdown",
                    "content": "`.pixivadmin notice`"
                }
            },
            {
                "type": "section",
                "text": {
                    "type": "kmarkdown",
                    "content": "`.pixivadmin detection`"
                }
            }
        ]
    });
}

export const pixivAdminMenu = new PixivAdminMenu(notice, detection, ban, kill, ping);
