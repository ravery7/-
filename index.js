require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  StringSelectMenuBuilder
} = require("discord.js");

const fs = require("fs");
const gameData = require("./data/gameData.js");
const shopData = require("./data/shopData.js");
const attackData = require("./data/attackData.js");

const ADMIN_ID = "569454799708487690";

const defaultUser = {
  money: 1000000,
  level: 1,
  durability: 100,
  maruLevel: 1,
  maruExp: 0,
  maruCooldown: 0
};

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

let users = {};

if (fs.existsSync("./users.json")) {
  users = JSON.parse(fs.readFileSync("./users.json", "utf8"));
}

function saveUsers() {
  fs.writeFileSync("./users.json", JSON.stringify(users, null, 2));
}

function getAttackSuccessRate(level, bossKey) {
  return attackData.successRates[level]?.[bossKey] ?? 0;
}

function getTodayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getMaruReward(level) {
  return {
    minMoney: 1000 + (level * 500),
    maxMoney: 3000 + (level * 1000),
    expGain: 20 + Math.floor(level * 2)
  };
}

function getMaruSuccessRate(level) {
  if (level <= 1) return 90;
  if (level <= 3) return 80;
  if (level <= 5) return 70;
  if (level <= 10) return 60;
  return 50;
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function ensureUser(userId) {
  if (!users[userId]) {
    users[userId] = { ...defaultUser };
  }

  if (users[userId].durability === undefined) {
    users[userId].durability = 100;
  }

  return users[userId];
}

client.once("ready", () => {
  console.log("봇이 실행되었습니다!");
});

client.on("interactionCreate", async interaction => {
  if (interaction.isChatInputCommand()) {
    const id = interaction.user.id;
    const user = ensureUser(id);

    if (!user.maruLevel) user.maruLevel = 1;
    if (!user.maruExp) user.maruExp = 0;
    if (!user.maruCooldown) user.maruCooldown = 0;

    /* ---------------- 강화 ---------------- */
    if (interaction.commandName === "강화") {
      const weaponData = gameData.weapons["Lv" + user.level];

      const upgradeButton = new ButtonBuilder()
        .setCustomId("upgrade")
        .setLabel("계속강화하기")
        .setStyle(ButtonStyle.Primary);

      const stopButton = new ButtonBuilder()
        .setCustomId("stop")
        .setLabel("강화그만하기")
        .setStyle(ButtonStyle.Danger);

      const row = new ActionRowBuilder().addComponents(upgradeButton, stopButton);

      const embed = new EmbedBuilder()
        .setColor("#5865F2")
        .setTitle("⚒ 강화 시스템")
        .setDescription(`현재 잔액: ${user.money.toLocaleString()}원

⚔ 현재 무기
Lv${user.level} 「${weaponData.name}」

버튼을 눌러 강화를 시작하세요.`)
        .setImage(weaponData.image);

      await interaction.reply({
        embeds: [embed],
        components: [row]
      });
      return;
    }

    /* ---------------- 상점 ---------------- */
    if (interaction.commandName === "상점") {
      const money = user.money;

      const weapon10Name = gameData.weapons["Lv" + shopData.weapon10.level].name;
      const weapon20Name = gameData.weapons["Lv" + shopData.weapon20.level].name;
      const weapon30Name = gameData.weapons["Lv" + shopData.weapon30.level].name;

      const menu = new StringSelectMenuBuilder()
        .setCustomId("shop_select")
        .setPlaceholder("구매할 무기를 선택하세요")
        .addOptions([
          {
            label: `Lv${shopData.weapon10.level} ${weapon10Name}`,
            description: `가격 ${shopData.weapon10.price.toLocaleString()}`,
            value: "buy10"
          },
          {
            label: `Lv${shopData.weapon20.level} ${weapon20Name}`,
            description: `가격 ${shopData.weapon20.price.toLocaleString()}`,
            value: "buy20"
          },
          {
            label: `Lv${shopData.weapon30.level} ${weapon30Name}`,
            description: `가격 ${shopData.weapon30.price.toLocaleString()}`,
            value: "buy30"
          }
        ]);

      const row = new ActionRowBuilder().addComponents(menu);

      const embed = new EmbedBuilder()
        .setColor("#E5E7EB")
        .setTitle("🧰 상점")
        .setDescription(`💵 현재 돈: ${money.toLocaleString()}

⚔️ Lv${shopData.weapon10.level} ${weapon10Name}
가격: ${shopData.weapon10.price.toLocaleString()}

⚔️ Lv${shopData.weapon20.level} ${weapon20Name}
가격: ${shopData.weapon20.price.toLocaleString()}

⚔️ Lv${shopData.weapon30.level} ${weapon30Name}
가격: ${shopData.weapon30.price.toLocaleString()}`);

      await interaction.reply({
        embeds: [embed],
        components: [row]
      });
      return;
    }

    /* ---------------- 정보 ---------------- */
    if (interaction.commandName === "정보") {
      const weaponName = gameData.weapons["Lv" + user.level].name;

      const embed = new EmbedBuilder()
        .setColor("#E5E7EB")
        .setTitle("🪪 정보")
        .setDescription(`닉네임: ${interaction.member.displayName}

💵 잔액: ${user.money.toLocaleString()}

⚔️ 무기
Lv${user.level} : ${weaponName} : 내구도 ${user.durability}`);

      await interaction.reply({
        embeds: [embed],
        allowedMentions: { parse: [] }
      });
      return;
    }

    /* ---------------- 무기판매 ---------------- */
    if (interaction.commandName === "무기판매") {
      const oldLevel = user.level;
      const weaponData = gameData.weapons["Lv" + oldLevel];

      if (!weaponData) {
        return interaction.reply({
          content: "❌ 현재 무기 데이터를 찾을 수 없습니다.",
          ephemeral: true
        });
      }

      if (oldLevel <= 1) {
        return interaction.reply({
          content: "❌ 기본 무기(Lv1)는 판매할 수 없습니다.",
          ephemeral: true
        });
      }

      const sellPrice = weaponData.sellPrice || 0;
      const weaponName = weaponData.name;

      const sellButton = new ButtonBuilder()
        .setCustomId("weapon_sell_confirm")
        .setLabel("판매하기")
        .setStyle(ButtonStyle.Danger);

      const cancelButton = new ButtonBuilder()
        .setCustomId("weapon_sell_cancel")
        .setLabel("취소")
        .setStyle(ButtonStyle.Secondary);

      const row = new ActionRowBuilder().addComponents(sellButton, cancelButton);

      await interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setColor("#f10f0f")
            .setTitle("무기 판매 확인")
            .setDescription(`현재 <@${interaction.user.id}>님의 보유중인 무기는
Lv${oldLevel} 「${weaponName}」 입니다

💰 판매금액: ${sellPrice.toLocaleString()}원
🛠 내구도: ${user.durability}`)
            .setImage(weaponData.image)
        ],
        components: [row],
        allowedMentions: { parse: [] }
      });
      return;
    }

    /* ---------------- 공격 ---------------- */
    if (interaction.commandName === "공격") {
      if (user.level <= 1) {
        return interaction.reply({
          content: "❌ Lv1 무기로는 공격할 수 없습니다.",
          ephemeral: true
        });
      }

      const today = getTodayString();

      if (user.lastAttackDate === today) {
        return interaction.reply({
          embeds: [
            new EmbedBuilder()
              .setColor("#ff0000")
              .setTitle("공격 불가❌")
              .setDescription("❌ 오늘은 이미 공격을 완료했습니다.")
          ],
          ephemeral: true
        });
      }

      const weaponData = gameData.weapons["Lv" + user.level];

      if (!weaponData) {
        return interaction.reply({
          content: "❌ 무기 데이터를 찾을 수 없습니다.",
          ephemeral: true
        });
      }

      const larvaRate = getAttackSuccessRate(user.level, "larva");
      const heraldRate = getAttackSuccessRate(user.level, "herald");
      const baronRate = getAttackSuccessRate(user.level, "baron");
      const elderRate = getAttackSuccessRate(user.level, "elder");

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId("attack_larva")
          .setLabel("유충")
          .setStyle(ButtonStyle.Success),
        new ButtonBuilder()
          .setCustomId("attack_herald")
          .setLabel("전령")
          .setStyle(ButtonStyle.Success),
        new ButtonBuilder()
          .setCustomId("attack_baron")
          .setLabel("바론")
          .setStyle(ButtonStyle.Success),
        new ButtonBuilder()
          .setCustomId("attack_elder")
          .setLabel("장로")
          .setStyle(ButtonStyle.Success)
      );

      const embed = new EmbedBuilder()
        .setColor("#3BA55D")
        .setTitle("공격⚔")
        .setDescription(`현재 보유중인 무기
LV.${user.level} 「${weaponData.name}」

오브젝트를 잡으러 협곡으로 떠나보자!!!
공격에 실패하면 무기의 레벨이 하락합니다.
(10,20,30,40레벨도 포함)

<던전 성공 확률>
유충 : ${larvaRate}%
전령 : ${heraldRate}%
바론 : ${baronRate}%
장로 : ${elderRate}%

내구도 : ${user.durability}

※ 1분안에 누르지않으면 공격기회를 잃습니다!`)
        .setImage(weaponData.image);

      user.attackExpiresAt = Date.now() + 60 * 1000;
      saveUsers();

      await interaction.reply({
        embeds: [embed],
        components: [row]
      });
      return;
    }

    /* ---------------- 마루 ---------------- */
    if (interaction.commandName === "마루") {
      user.maruLevel = 1;

      const successCases = [
        {
          title: "마루 돌보기",
          text: "외출한 언니를 대신해 마루와 산책을 하면 용돈을 준다고 했다. 마루가 좋아하는 나뭇가지들을 왕창 주워줬다. 용돈 벌이 성공🐾",
          image: "https://cdn.discordapp.com/attachments/1484757682865836132/1484757737429663874/ed90ff53973a4de7.png"
        },
        {
          title: "마루 돌보기",
          text: "친구와 놀러간 언니를 대신해 마루를 돌봐주면 용돈을 받을 수 있다. 숙제를 봐주고 마루가 좋아하는 고구마를 잔뜩 삶아줬다. 용돈 벌이 성공🍠",
          image: "https://cdn.discordapp.com/attachments/1484757682865836132/1484757754856869948/f331cc10edb28fd8.png"
        },
        {
          title: "마루 돌보기",
          text: "바쁜 언니를 위해 마루를 씻겼더니 뽀송뽀송한 마루를 본 언니가 용돈을줬다😶‍🌫️",
          image: "https://cdn.discordapp.com/attachments/1484757682865836132/1484759339167383604/630523769e7c655e.png"
        }
      ];

      const failCase = {
        title: "마루 돌보기",
        text: "애착인형이 망가져 기분이 안좋은 마루에게 간식과 장난감을 대령했더니 지갑이 탈탈 털렸다😂",
        image: "https://cdn.discordapp.com/attachments/1484757682865836132/1484757718324609034/b7829dd2ff264ea3.png"
      };

      if (!user.maruCooldown) user.maruCooldown = 0;

      const now = Date.now();

      if (now < user.maruCooldown) {
        const left = Math.ceil((user.maruCooldown - now) / 1000);

        return interaction.reply({
          content: `⏳ ${left}초 후에 다시 사용할 수 있습니다.`,
          ephemeral: true
        });
      }

      const successRate = 90;
      const success = Math.random() * 100 < successRate;
      const color = success ? "#22c55e" : "#ef4444";

      let selectedCase;
      let earnedMoney = 0;

      if (success) {
        selectedCase = successCases[Math.floor(Math.random() * successCases.length)];
        earnedMoney = 1000000000;
        user.money += earnedMoney;
      } else {
        selectedCase = failCase;
        earnedMoney = -500000000;
        user.money += earnedMoney;
      }

      user.maruCooldown = now + 5000;

      saveUsers();

      return interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(color)
            .setAuthor({
              name: interaction.user.username
            })
            .setTitle(selectedCase.title)
            .setThumbnail(selectedCase.image)
            .setDescription(
              `${selectedCase.text}\n\n` +
              `잔액: ${user.money.toLocaleString()}원 (${earnedMoney >= 0 ? "+" : ""}${earnedMoney.toLocaleString()})\n` +
              `마루 레벨 : ${user.maruLevel}`
            )
        ]
      });
    }

    /* ---------------- 도박 ---------------- */
    if (interaction.commandName === "경쟁전") {
      const amount = interaction.options.getInteger("금액");

      if (amount < 1000) {
        return interaction.reply({
          content: "❌ 1,000원 이상 입력해야 합니다.",
          ephemeral: true
        });
      }

      if (user.money <= 0) {
        return interaction.reply({
          content: "❌ 잔액이 0원 이하이면 경쟁전을 할 수 없습니다.",
          ephemeral: true
        });
      }

      if (user.money < amount) {
        return interaction.reply({
          content: "💰 돈이 부족합니다.",
          ephemeral: true
        });
      }

      const gambleTiers = [
        { name: "언랭", multiplier: -5, chance: 4.5, icon: "https://cdn.discordapp.com/emojis/1481642730059858112.webp?size=96", color: "#9CA3AF", percentile: "하위 5", message: "언랭은 배팅한 금액의 5배를 잃습니다." },
        { name: "브론즈", multiplier: -2, chance: 20, icon: "https://cdn.discordapp.com/emojis/1481642775333306451.webp?size=96", color: "#CD7F32", percentile: "하위 25", message: "브론즈는 배팅한 금액의 2배를 잃습니다." },
        { name: "실버", multiplier: -1, chance: 30, icon: "https://cdn.discordapp.com/emojis/1481642811689533520.webp?size=96", color: "#C0C0C0", percentile: "상위 75", message: "실버는 배팅한 금액만큼 잃습니다." },
        { name: "골드", multiplier: 1, chance: 32, icon: "https://cdn.discordapp.com/emojis/1481642850545307771.webp?size=96", color: "#FFD700", percentile: "상위 50", message: "골드는 배팅한 금액만큼 얻습니다." },
        { name: "플래티넘", multiplier: 2, chance: 9.5, icon: "https://cdn.discordapp.com/emojis/1481642886864044152.webp?size=96", color: "#00C896", percentile: "상위 15", message: "플래티넘은 배팅한 금액의 2배를 얻습니다." },
        { name: "크리스탈", multiplier: 5, chance: 3.6, icon: "https://cdn.discordapp.com/emojis/1481642989267849397.webp?size=96", color: "#5DADE2", percentile: "상위 4", message: "크리스탈은 배팅한 금액의 5배를 얻습니다." },
        { name: "다이아", multiplier: 20, chance: 0.34, icon: "https://cdn.discordapp.com/emojis/1481643036810149908.webp?size=96", color: "#3B82F6", percentile: "상위 0.4", message: "다이아몬드는 배팅한 금액의 20배를 얻습니다." },
        { name: "마스터", multiplier: 50, chance: 0.04, icon: "https://cdn.discordapp.com/emojis/1481643064119525488.webp?size=96", color: "#8B5CF6", percentile: "상위 0.06", message: "마스터는 배팅한 금액의 50배를 얻습니다." },
        { name: "서바이버", multiplier: 100, chance: 0.02, icon: "https://cdn.discordapp.com/emojis/1481643092326088725.webp?size=96", color: "#EF4444", percentile: "상위 0.02", message: "서바이버는 배팅한 금액의 100배를 얻습니다." }
      ];

      const rand = Math.random() * 100;
      let cumulative = 0;
      let result = gambleTiers[0];

      for (const tier of gambleTiers) {
        cumulative += tier.chance;
        if (rand < cumulative) {
          result = tier;
          break;
        }
      }

      const profit = amount * result.multiplier;
      user.money += profit;

      saveUsers();

      const sign = profit >= 0 ? "+" : "";

      const embed = new EmbedBuilder()
        .setColor(result.color)
        .setTitle("배그 경쟁전 결과")
        .setThumbnail(result.icon)
        .setDescription(`[결과] 상위 ${result.percentile}%

<@${interaction.user.id}>님의 티어는 ${result.name}입니다.

잔액: ${user.money.toLocaleString()}원 (${sign}${profit.toLocaleString()})

${result.message}`);

      await interaction.reply({
        embeds: [embed]
      });
      return;
    }

    /* ---------------- 복권 ---------------- */
    if (interaction.commandName === "복권") {
      const amount = interaction.options.getInteger("금액");

      if (amount < 1000) {
        return interaction.reply({
          content: "❌ 1,000원 이상 입력해야 합니다.",
          ephemeral: true
        });
      }

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId(`lotto_1_${amount}`)
          .setLabel("🐶")
          .setStyle(ButtonStyle.Success),
        new ButtonBuilder()
          .setCustomId(`lotto_2_${amount}`)
          .setLabel("🐻")
          .setStyle(ButtonStyle.Primary),
        new ButtonBuilder()
          .setCustomId(`lotto_3_${amount}`)
          .setLabel("🐯")
          .setStyle(ButtonStyle.Secondary),
        new ButtonBuilder()
          .setCustomId(`lotto_4_${amount}`)
          .setLabel("🐰")
          .setStyle(ButtonStyle.Danger)
      );

      return interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setColor("#ca00ca")
            .setTitle("복권")
            .setDescription(
              `아래 4개의 복권중에 하나를 선택해 주세요\n` +
              `미니마니모가 고른것과 일치해야 합니다.\n` +
              `3분안에 눌러주세요!\n\n` +
              `베팅금액 : ${amount.toLocaleString()}원\n\n` +
              `당첨시 베팅금액 5배를 얻습니다.`
            )
        ],
        components: [row]
      });
    }

    /* ---------------- 파산신청 ---------------- */
    if (interaction.commandName === "파산신청") {
      if (!user.bankruptcyCooldown) {
        user.bankruptcyCooldown = 0;
      }

      const now = Date.now();
      const cooldown = 60 * 1000;

      if (now < user.bankruptcyCooldown) {
        const remaining = user.bankruptcyCooldown - now;
        const minutes = Math.floor(remaining / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);

        return interaction.reply({
          embeds: [
            new EmbedBuilder()
              .setColor("#ff0000")
              .setTitle("📄 파산신청")
              .setDescription(`❌ 아직 파산신청을 다시 할 수 없습니다.\n⏰ 남은 시간: ${minutes}분 ${seconds}초`)
          ],
          ephemeral: true
        });
      }

      if (user.money >= 0) {
        return interaction.reply({
          embeds: [
            new EmbedBuilder()
              .setColor("#ff0000")
              .setTitle("📄 파산신청")
              .setDescription("❌ 잔액이 음수일 때만 파산신청이 가능합니다.")
          ],
          ephemeral: true
        });
      }

      let resultText = "파산신청 승인\n잔액이 모두 탕감되었습니다.";
      let color = "#50db44";

user.money = 0;

      user.bankruptcyCooldown = now + cooldown;
      saveUsers();

      const embed = new EmbedBuilder()
        .setColor(color)
        .setTitle("파산신청 결과")
        .setDescription(`${resultText}

현재 잔액: ${user.money.toLocaleString()}원
파산신청은 1분마다 가능합니다.`);

      await interaction.reply({
        embeds: [embed]
      });
      return;
    }

    /* ---------------- 돈지급 ---------------- */
    if (interaction.commandName === "돈지급") {
      if (interaction.user.id !== ADMIN_ID) {
        return interaction.reply({
          content: "⛔ 관리자 전용 명령어입니다.",
          ephemeral: true
        });
      }

      const target = interaction.options.getUser("유저");
      const amount = interaction.options.getInteger("금액");

      if (!users[target.id]) {
        users[target.id] = { ...defaultUser, money: 0 };
      }

      users[target.id].money += amount;
      saveUsers();

      await interaction.reply({
        content: `💵 <@${target.id}>에게 ${amount.toLocaleString()} 지급 완료`,
        allowedMentions: { parse: [] }
      });
      return;
    }

    /* ---------------- 돈초기화 ---------------- */
    if (interaction.commandName === "돈초기화") {
      if (interaction.user.id !== ADMIN_ID) {
        return interaction.reply({
          content: "⛔ 관리자 전용 명령어입니다.",
          ephemeral: true
        });
      }

      const target = interaction.options.getUser("유저");

      if (!users[target.id]) {
        users[target.id] = { ...defaultUser, money: 0 };
      }

      users[target.id].money = 0;
      saveUsers();

      await interaction.reply({
        content: `💸 <@${target.id}>의 돈을 초기화했습니다.`,
        allowedMentions: { parse: [] }
      });
      return;
    }

    /* ---------------- 레벨설정 ---------------- */
    if (interaction.commandName === "레벨설정") {
      if (interaction.user.id !== ADMIN_ID) {
        return interaction.reply({
          content: "⛔ 관리자 전용 명령어입니다.",
          ephemeral: true
        });
      }

      const target = interaction.options.getUser("유저");
      const level = interaction.options.getInteger("레벨");

      if (!users[target.id]) {
        users[target.id] = { ...defaultUser, money: 0 };
      }

      users[target.id].level = level;
      users[target.id].durability = 100;

      saveUsers();

      await interaction.reply({
        content: `🔧 <@${target.id}> 강화레벨 Lv${level} 설정 완료`,
        allowedMentions: { parse: [] }
      });
      return;
    }

    /* ---------------- 유저정보초기화 ---------------- */
    if (interaction.commandName === "유저정보초기화") {
      if (interaction.user.id !== ADMIN_ID) {
        return interaction.reply({
          content: "⛔ 관리자 전용 명령어입니다.",
          ephemeral: true
        });
      }

      const target = interaction.options.getUser("유저");

      users[target.id] = {
        ...defaultUser,
        money: 0,
        level: 1,
        durability: 100
      };

      saveUsers();

      await interaction.reply({
        content: `🧹 <@${target.id}> 유저 데이터 초기화 완료`,
        allowedMentions: { parse: [] }
      });
      return;
    }

    /* ---------------- 훔쳐보기 ---------------- */
    if (interaction.commandName === "훔쳐보기") {
      const target = interaction.options.getUser("유저");
      const targetUser = ensureUser(target.id);

      const level = Number(targetUser.level);
      const weaponData = gameData.weapons[`Lv${level}`];
      const weaponName = weaponData ? weaponData.name : "알 수 없는 무기";

      return interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setColor("#2b2d31")
            .setTitle("👀 훔쳐보기")
            .setDescription(
              `${target.username}의 정보를 몰래 훔쳐봤다.\n\n` +
              `잔액: ${targetUser.money.toLocaleString()}원\n` +
              `무기: Lv${level}: ${weaponName} (${targetUser.durability})`
            )
        ]
      });
    }
  }

  /* ---------------- 버튼 ---------------- */
  if (interaction.isButton()) {
    const ownerId = interaction.message.interaction?.user?.id;

    if (ownerId && interaction.user.id !== ownerId) {
      return interaction.reply({
        content: "이 버튼은 명령어를 실행한 사람만 사용할 수 있습니다.",
        ephemeral: true
      });
    }

    if (interaction.customId === "stop") {
      await interaction.update({
        embeds: interaction.message.embeds,
        components: [],
        content: null
      });
      return;
    }

    /* ---------------- 공격 버튼 ---------------- */
    if (
      interaction.customId === "attack_larva" ||
      interaction.customId === "attack_herald" ||
      interaction.customId === "attack_baron" ||
      interaction.customId === "attack_elder"
    ) {
      const id = interaction.user.id;
      const user = ensureUser(id);

      if (!user.attackExpiresAt || Date.now() > user.attackExpiresAt) {
        return interaction.update({
          embeds: [
            new EmbedBuilder()
              .setColor("#ff0000")
              .setTitle("공격 실패❌")
              .setDescription("⏰ 1분 안에 선택하지 않아 공격 기회를 잃었습니다.")
          ],
          components: []
        });
      }

      const bossKey = interaction.customId.replace("attack_", "");
      const boss = attackData.bosses[bossKey];
      const successRate = getAttackSuccessRate(user.level, bossKey);

      const dungeonNames = {
        larva: "유충",
        herald: "전령",
        baron: "바론",
        elder: "장로"
      };

      const dungeonName = dungeonNames[bossKey] || boss.name;

      const oldLevel = user.level;
      const oldWeaponData = gameData.weapons["Lv" + oldLevel];

      if (!oldWeaponData) {
        return interaction.update({
          embeds: [
            new EmbedBuilder()
              .setColor("#ff0000")
              .setTitle("공격 실패❌")
              .setDescription("❌ 현재 무기 데이터를 찾을 수 없습니다.")
          ],
          components: []
        });
      }

      const oldWeaponName = oldWeaponData.name;

      const rand = Math.random() * 100;
      const isSuccess = rand < successRate;

      const lossMin = boss.durabilityLoss.min;
      const lossMax = boss.durabilityLoss.max;
      const durabilityLoss = Math.floor(Math.random() * (lossMax - lossMin + 1)) + lossMin;

      user.durability = Math.max(0, user.durability - durabilityLoss);

      let reward = 0;
      let durabilityBroken = false;
      let levelDropByDurability = 0;

      if (isSuccess) {
        reward = Math.floor((oldWeaponData.sellPrice || 0) * boss.rewardPercent);
        user.money += reward;
      } else {
        user.level = Math.max(1, user.level - 1);
      }

      if (user.durability <= 0) {
        durabilityBroken = true;
        levelDropByDurability = Math.floor(Math.random() * 2) + 1;
        user.level = Math.max(1, user.level - levelDropByDurability);
      }

      if (user.level !== oldLevel) {
        user.durability = 100;
      }

      const today = getTodayString();
      user.lastAttackDate = today;
      user.attackExpiresAt = 0;

      saveUsers();

      const currentWeaponData = gameData.weapons["Lv" + user.level];
      const currentWeaponName = currentWeaponData.name;

      if (isSuccess) {
        const successDescription = durabilityBroken
          ? `오브젝트 ${dungeonName} 처치에 성공했습니다!!
보상으로 ${reward.toLocaleString()}원을 얻습니다!!

하지만 내구도가 0이 되어 무기 레벨이 ${levelDropByDurability} 하락했습니다...
잔액 : ${user.money.toLocaleString()}원 (+${reward.toLocaleString()})

LV.${oldLevel} 「${oldWeaponName}」
🔻🔻🔻🔻
LV.${user.level} 「${currentWeaponName}」

내구도 : ${user.durability} (초기화)`
          : `오브젝트 ${dungeonName} 처치에 성공했습니다!!
보상으로 ${reward.toLocaleString()}원을 얻습니다!!

잔액 : ${user.money.toLocaleString()}원 (+${reward.toLocaleString()})

LV.${user.level} 「${currentWeaponName}」
내구도 : ${user.durability} (-${durabilityLoss})`;

        const successEmbed = new EmbedBuilder()
          .setColor("#22c55e")
          .setDescription(successDescription)
          .setImage(currentWeaponData.image)
          .setFooter({ text: "공격에 실패하면 무기의 레벨이 하락한다도." });

        await interaction.update({
          embeds: [successEmbed],
          components: [],
          allowedMentions: { parse: [] }
        });

        return;
      }

      const failDescription = durabilityBroken
        ? `오브젝트 ${dungeonName} 공격에 실패했습니다...
검의 단계가 하락합니다....

기본 실패로 1 하락 + 내구도 파괴로 ${levelDropByDurability} 하락
LV.${oldLevel} 「${oldWeaponName}」
🔻🔻🔻🔻
LV.${user.level} 「${currentWeaponName}」

내구도 : ${user.durability} (초기화)`
        : `오브젝트 ${dungeonName} 공격에 실패했습니다...
검의 단계가 1 하락합니다....

LV.${oldLevel} 「${oldWeaponName}」
🔻🔻🔻🔻
LV.${user.level} 「${currentWeaponName}」

내구도 : ${user.durability} (-${durabilityLoss})`;

      const failEmbed = new EmbedBuilder()
        .setColor("#ef4444")
        .setTitle("⚔ 공격실패❌")
        .setDescription(failDescription)
        .setImage(currentWeaponData.image)
        .setFooter({ text: "공격에 실패하면 무기의 레벨이 하락합니다." });

      await interaction.update({
        embeds: [failEmbed],
        components: [],
        allowedMentions: { parse: [] }
      });

      return;
    }

    /* ---------------- 복권 버튼 ---------------- */
    if (interaction.customId.startsWith("lotto_")) {
      const id = interaction.user.id;
      const user = ensureUser(id);

      const parts = interaction.customId.split("_");
      const userPick = Number(parts[1]);
      const amount = Number(parts[2]);

      const botPick = Math.floor(Math.random() * 4) + 1;

      let resultText = "";
      let color = "#ef4444";
      let moneyChange = 0;

      const iconMap = {
        1: "🐶",
        2: "🐻",
        3: "🐯",
        4: "🐰"
      };

      if (userPick === botPick) {
        moneyChange = amount * 5;
        user.money += moneyChange;
        color = "#22c55e";
        resultText = "🎉 복권 당첨!";
      } else {
        moneyChange = -(amount * 2);
        user.money += moneyChange;
        resultText = "💥 복권 실패!";
      }

      saveUsers();

      return interaction.update({
        embeds: [
          new EmbedBuilder()
            .setColor(color)
            .setTitle("복권 결과")
            .setDescription(
              `${resultText}\n\n` +
              `내가 고른 복권: ${iconMap[userPick]}\n` +
              `미니마니모가 고른 복권: ${iconMap[botPick]}\n\n` +
              `잔액: ${user.money.toLocaleString()}원 (${moneyChange >= 0 ? "+" : ""}${moneyChange.toLocaleString()})`
            )
        ],
        components: []
      });
    }

    /* ---------------- 무기판매 버튼 ---------------- */
    if (interaction.customId === "weapon_sell_cancel") {
      await interaction.update({
        embeds: [
          new EmbedBuilder()
            .setColor("#9CA3AF")
            .setTitle("무기 판매 취소")
            .setDescription("무기 판매가 취소되었습니다.")
        ],
        components: []
      });
      return;
    }

    if (interaction.customId === "weapon_sell_confirm") {
      const id = interaction.user.id;
      const user = ensureUser(id);
      const oldLevel = user.level;
      const weaponData = gameData.weapons["Lv" + oldLevel];

      if (!weaponData) {
        return interaction.reply({
          content: "❌ 현재 무기 데이터를 찾을 수 없습니다.",
          ephemeral: true
        });
      }

      if (oldLevel <= 1) {
        return interaction.reply({
          content: "❌ 판매할 무기가 없습니다.",
          ephemeral: true
        });
      }

      const sellPrice = weaponData.sellPrice || 0;
      const weaponName = weaponData.name;

      user.money += sellPrice;
      user.level = 1;
      user.durability = 100;

      saveUsers();

      const baseWeaponData = gameData.weapons["Lv1"];
      const baseWeaponName = baseWeaponData?.name || "기본 무기";

      await interaction.update({
        embeds: [
          new EmbedBuilder()
            .setColor("#50db44")
            .setTitle("무기 판매💸")
            .setDescription(`<@${interaction.user.id}> 님이 보유중인
LV.${oldLevel} 「${weaponName}」를 판매하였습니다!
기본 무기 LV.1 「${baseWeaponName}」를 획득합니다.

잔액 : ${user.money.toLocaleString()}원 (+${sellPrice.toLocaleString()}원)`)
            .setImage(baseWeaponData.image)
        ],
        components: [],
        allowedMentions: { parse: [] }
      });
      return;
    }

    /* ---------------- 강화 버튼 ---------------- */
    if (interaction.customId === "upgrade") {
      const id = interaction.user.id;
      const user = ensureUser(id);
      const level = user.level;

      if (level >= 50) {
        return interaction.reply({
          content: "🏆 최대 강화 +50 입니다.",
          ephemeral: true
        });
      }

      let data = gameData.upgrade[level];
      let nextData = gameData.upgrade[level + 1];

      if (!nextData) {
        nextData = data;
      }

      if (!data) {
        return interaction.reply({
          content: "강화 데이터 오류",
          ephemeral: true
        });
      }

      let successRate = data.success;
      let destroyRate = data.destroy;
      let cost = data.cost;

      if (user.money < cost) {
        const embed = new EmbedBuilder()
          .setColor("#ff0000")
          .setTitle("💵 돈 부족")
          .setDescription(`필요 금액: ${cost.toLocaleString()}`);

        await interaction.reply({
          embeds: [embed],
          ephemeral: true
        });

        return;
      }

      user.money -= cost;

      const rand = Math.random() * 100;

      let result = "";
      let color = "#57F287";

      if (rand <= destroyRate) {
        user.level = 1;
        result = "💥 무기 파괴 → Lv1 초기화";
        color = "#ff0000";
      } else if (rand <= destroyRate + successRate) {
        user.level++;
        result = `✅ 강화 성공 → Lv${user.level}`;
        color = "#57F287";
      } else {
        color = "#ff0000";

        if (user.level % 10 === 0) {
          result = `❌ 강화 실패 → 단계 유지 (Lv${user.level})`;
        } else {
          user.level = Math.max(1, user.level - 1);
          result = `❌ 강화 실패 → Lv${user.level}`;
        }
      }

      if (user.level !== level) {
        user.durability = 100;
      }

      saveUsers();

      const currentData = gameData.upgrade[user.level];

      const upgradeButton = new ButtonBuilder()
        .setCustomId("upgrade")
        .setLabel("계속 강화하기")
        .setStyle(ButtonStyle.Primary);

      const stopButton = new ButtonBuilder()
        .setCustomId("stop")
        .setLabel("강화 그만하기")
        .setStyle(ButtonStyle.Danger);

      const row = new ActionRowBuilder().addComponents(upgradeButton, stopButton);

      const weaponData = gameData.weapons["Lv" + user.level];
      const weapon = weaponData.name;

      const embed = new EmbedBuilder()
        .setColor(color)
        .setTitle("⚒ 무기 강화")
        .setDescription(`⚔️ 현재 무기: ${weapon}
🔧 강화 단계: Lv${user.level}

🎲 강화 확률
성공: ${currentData.success}%
파괴: ${currentData.destroy}%

💵 강화 비용: ${currentData.cost.toLocaleString()}
💵 현재 잔액: ${user.money.toLocaleString()}

${result}

버튼을 눌러 계속 강화할 수 있습니다.`)
        .setImage(weaponData.image);

      await interaction.deferUpdate();

      await interaction.message.edit({
        embeds: [embed],
        components: [row]
      });
      return;
    }
  }

  /* ---------------- 상점 드롭다운 ---------------- */
  if (interaction.isStringSelectMenu()) {
    if (interaction.customId === "shop_select") {
      const id = interaction.user.id;

      if (!users[id]) {
        users[id] = { ...defaultUser, money: 0 };
      }

      const user = ensureUser(id);
      const value = interaction.values[0];

      let level = 0;
      let price = 0;

      if (value === "buy10") {
        level = shopData.weapon10.level;
        price = shopData.weapon10.price;
      }

      if (value === "buy20") {
        level = shopData.weapon20.level;
        price = shopData.weapon20.price;
      }

      if (value === "buy30") {
        level = shopData.weapon30.level;
        price = shopData.weapon30.price;
      }

      if (user.level > level) {
        return interaction.reply({
          content: "❌ 선택한 무기보다 보유한 무기가 더 높습니다.",
          ephemeral: true
        });
      }

      if (user.money < price) {
        return interaction.reply({
          content: "💵 돈이 부족합니다.",
          ephemeral: true
        });
      }

      user.money -= price;
      user.level = level;
      user.durability = 100;

      saveUsers();

      await interaction.reply(`🛒 Lv${level} 무기 구매 완료!\n💵 남은 돈: ${user.money.toLocaleString()}`);
      return;
    }
  }
});
client.login(process.env.TOKEN);