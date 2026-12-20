import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";

export const data = new SlashCommandBuilder()
    .setName("say-borgar")
    .setDescription("say borgar n times")
    .addIntegerOption(o => 
        o.setName("n")
        .setDescription("number of borgar's you want")
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(50)
    );

export async function execute(interaction: ChatInputCommandInteraction) {
    const n = interaction.options.getInteger("n", true);

    let msg = "";
    for (let i = 0; i < n; i++) {
        msg += "borgar\n";
    }

    return interaction.reply(msg);
}