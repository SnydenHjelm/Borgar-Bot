import {Client} from "discord.js";
import { deployCommands } from "./commands/deploy-commands";
import { commands } from "./commands/commands";
import { config } from "./config";

const client = new Client({
    intents: ["Guilds", "GuildMessages", "DirectMessages"]
});

client.once("ready", async () => {
    console.log("borgar bot ready");

    for (const guild of client.guilds.cache.values()) {
        await deployCommands({ guildId: guild.id });
    }
})

client.on("guildCreate", async (guild) => {
    await deployCommands({ guildId: guild.id })
})

client.on("interactionCreate", async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    const { commandName } = interaction;

    const command = commands[commandName as keyof typeof commands];

    if (command) {
        await command.execute(interaction);
    }
});

client.login(config.DISCORD_TOKEN);