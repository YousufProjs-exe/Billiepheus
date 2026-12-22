
import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const token = process.env.SLACK_BOT_TOKEN;
const signingSecret = process.env.SLACK_SIGNING_SECRET;

if (!token || !signingSecret) {
    throw new Error("Missing SLACK_BOT_TOKEN or SLACK_SIGNING_SECRET in .env");
}

const app = new App({
    token,
    signingSecret,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Yooooo!!! <@${event.user}> Welcome to #billiepheus :meoww:`);
        }
    });

    app.message("meow", async ({ say, message }) => {
        const thread_ts = "thread_ts" in message && message.thread_ts
            ? message.thread_ts
            : message.ts;
    
        await say({
            text: "MeowwW :kitty-wow: lol ez one but u got one secret message!",
            thread_ts
        });
    });
    
    app.message("lol", async ({ say, message }) => {
        const thread_ts = "thread_ts" in message && message.thread_ts
            ? message.thread_ts
            : message.ts;
    
        await say({
            text: "whats so funny !? >> i wanna listen it too !!! :cat-ok:",
            thread_ts
        });
    });
    
    app.message("cat where", async ({ say, message }) => {
        const thread_ts = "thread_ts" in message && message.thread_ts
            ? message.thread_ts
            : message.ts;
    
        await say({
            text: "yo im here :cat-chips:",
            thread_ts
        });
    });

    app.command("/billiepheus", async ({ ack, respond }) => {
        await ack(); 
        await respond("Yooo agn !! Billiepheus meeow s back !")
    })

    await app.start(Number(process.env.PORT) || 3000);
    app.logger.info("Im alive :P");
})();
