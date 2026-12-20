import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
    .setName("borgar")
    .setDescription("mmmm borgar");

export async function execute(interaction: ChatInputCommandInteraction) {
    return interaction.reply("borgar");
}