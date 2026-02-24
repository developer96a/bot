// ================= IMPORTS =================
const { Client, GatewayIntentBits, EmbedBuilder, ButtonBuilder, ActionRowBuilder, ButtonStyle, StringSelectMenuBuilder } = require("discord.js");

// ================= CONFIG =================
const TOKEN = process.env.TOKEN; // token via Railway

const CHANNEL_VERIFY  = "1466955591057539215"; 
const ROLE_VERIFIED   = "1466955587731325179"; 
const WELCOME_CHANNEL = "1466955590231392344"; 
const LEAVE_CHANNEL   = "1466955590231392345"; 

const BANNER_GIF_VERIFY  = "https://cdn.discordapp.com/attachments/1464974446627520648/1475926649295081614/standard.gif";
const BANNER_GIF_WELCOME = "https://cdn.discordapp.com/attachments/1464974446627520648/1475926649295081614/standard.gif";
const BANNER_GIF_LEAVE   = "https://cdn.discordapp.com/attachments/1464974446627520648/1475926649295081614/standard.gif";

// ================= CLIENT =================
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers] });

// ================= BOAS-VINDAS =================
client.on("guildMemberAdd", async member => {
  try {
    const channel = await member.guild.channels.fetch(WELCOME_CHANNEL);
    if (!channel) return;

    const embed = new EmbedBuilder()
      .setTitle(`👋 Bem-vindo(a), ${member.user.username}!`)
      .setDescription(`Seja bem-vindo(a) a Quebrada! <a:yng2:1475927335403393216>\nNão se esqueça de ler as regras para evitar punições!`)
      .setColor(0x5865f2)
      .setImage(BANNER_GIF_WELCOME);

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setLabel("Preview")
        .setStyle(ButtonStyle.Link)
        .setURL(`https://discord.com/channels/${member.guild.id}/1469401071792296016`)
        .setEmoji("<a:designideal_nitro:1475928011156226191>"),
      new ButtonBuilder()
        .setLabel("Regras")
        .setStyle(ButtonStyle.Link)
        .setURL(`https://discord.com/channels/${member.guild.id}/1475910810147623022`)
        .setEmoji("📜")
    );

    await channel.send({ content: `<@${member.id}>`, embeds: [embed], components: [row] });
  } catch (err) {
    console.error("Erro ao enviar boas-vindas:", err);
  }
});

// ================= SAÍDA =================
client.on("guildMemberRemove", async member => {
  try {
    const channel = await member.guild.channels.fetch(LEAVE_CHANNEL);
    if (!channel) return;

    const embed = new EmbedBuilder()
      .setTitle(`<:partnes:1475933685739163933> Até logo, ${member.user.username}!`)
      .setDescription(`Volte sempre!`)
      .setColor(0xFF0000)
      .setImage(BANNER_GIF_LEAVE);

    await channel.send({ content: `<@${member.id}> saiu do servidor.`, embeds: [embed] });
  } catch (err) {
    console.error("Erro ao enviar mensagem de saída:", err);
  }
});

// ================= VERIFY =================
client.once("ready", async () => {
  console.log("🔥 BOT ONLINE");

  const channel = await client.channels.fetch(CHANNEL_VERIFY);
  if (!channel) return;

  await channel.bulkDelete(10).catch(() => {});

  const embed = new EmbedBuilder()
    .setTitle("🤖 Sistema de Verificação")
    .setDescription(`Selecione o **código correto** para liberar o acesso ao servidor.\n\n🔎 **Código correto:** \`RHA-FRR\`\n\n❗ Escolher errado resultará em falha na verificação.`)
    .setColor(0x5865f2)
    .setImage(BANNER_GIF_VERIFY);

  const menu = new StringSelectMenuBuilder()
    .setCustomId("verify_menu")
    .setPlaceholder("Selecione o código")
    .addOptions([
      { label: "RHA-FRR", value: "ok", emoji: "❓" },
      { label: "ABC-123", value: "x1", emoji: "❓" },
      { label: "ZZZ-999", value: "x2", emoji: "❓" }
    ]);

  await channel.send({ embeds: [embed], components: [new ActionRowBuilder().addComponents(menu)] });
});

// ================= INTERAÇÕES =================
client.on("interactionCreate", async interaction => {
  if (interaction.isStringSelectMenu() && interaction.customId === "verify_menu") {
    if (interaction.values[0] === "ok") {
      await interaction.member.roles.add(ROLE_VERIFIED);
      return interaction.reply({ content: "✅ Verificação concluída!", ephemeral: true });
    }
    return interaction.reply({ content: "❌ Código incorreto.", ephemeral: true });
  }
});

// ================= LOGIN =================
client.login(TOKEN);