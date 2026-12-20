import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";

export const data = new SlashCommandBuilder()
    .setName("guess")
    .setDescription("guess a number bewteen 1-100")
    .addIntegerOption(o =>
        o.setName("n")
        .setDescription("number you want to guess")
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(100)
    );

export async function execute(interaction: ChatInputCommandInteraction) {
    const n = interaction.options.getInteger("n");
    const random = Math.floor(Math.random() * 100) + 1;

    let msg = n === random ? `correct! number was: ${random}` : `incorrect! number was: ${random}`;
    return interaction.reply(msg);
}