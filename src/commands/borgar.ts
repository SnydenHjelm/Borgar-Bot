import { CommandInteraction, SlashCommandBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
    .setName("borgar")
    .setDescription("mmmm borgar");

export async function execute(interaction: CommandInteraction) {
    return interaction.reply("borgar");
}