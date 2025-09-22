
import { ExtendedClient } from "./structs/ExtendedClient"
export * from "colors"
import config from "./config.json"

const client = new ExtendedClient();

client.start();

export { client, config }


client.on("clientReady", () => {
    console.log("bot orlaine".green);
})

client.on("messageCreate", (message) => {
    
    message.reply({
        content: `Olá ${message.author.username}`
    })
})