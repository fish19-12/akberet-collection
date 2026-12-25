const { Markup, Telegraf } = require("telegraf");
const { buildDenbegnayeSupportPrompt } = require("./denbegnayeSupportPrompt");

const MAX_INPUT_CHARACTERS = 4000;
const MAX_CONVERSATION_MESSAGES = 12;
const MAX_TELEGRAM_MESSAGE_CHARACTERS = 4000;
const RATE_LIMIT_MESSAGES = 10;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const conversations = new Map();
const requestTimestamps = new Map();

function normalizeTelegramUrl(value, name, fallback, optional = false) {
  const rawValue = value?.trim() || fallback;
  if (!rawValue) {
    if (optional) return null;
    throw new Error(`${name} is required when the Telegram bot is enabled.`);
  }

  const candidate = rawValue.startsWith("@")
    ? `https://t.me/${rawValue.slice(1)}`
    : rawValue;

  let url;
  try {
    url = new URL(candidate);
  } catch {
    throw new Error(`${name} must be a valid Telegram URL or @username.`);
  }

  if (url.protocol !== "https:" || !["t.me", "telegram.me"].includes(url.hostname)) {
    throw new Error(`${name} must point to a public https://t.me link.`);
  }

  return url.toString();
}

function normalizeWebsiteUrl(value) {
  const candidate = value?.trim() || "https://denbegnaye.com";

  let url;
  try {
    url = new URL(candidate);
  } catch {
    throw new Error("TELEGRAM_WEBSITE_URL must be a valid website URL.");
  }

  if (url.protocol === "http:") url.protocol = "https:";
  if (url.protocol !== "https:") {
    throw new Error("TELEGRAM_WEBSITE_URL must use HTTPS.");
  }

  return url.toString();
}

function createWelcomeKeyboard({ supportUrl, communityUrl, channelUrl, websiteUrl }) {
  const channelButton = channelUrl
    ? Markup.button.url("📢 Join Denbegnaye channel", channelUrl)
    : Markup.button.callback("📢 Join Denbegnaye channel", "channel_link_pending");

  return Markup.inlineKeyboard([
    [
      Markup.button.url("💬 Support", supportUrl),
      Markup.button.url("👥 Join community", communityUrl),
    ],
    [channelButton],
    [Markup.button.url("🌐 Visit Denbegnaye", websiteUrl)],
  ]);
}

function buildWelcomeMessage(firstName) {
  const greeting = firstName?.trim() ? `, ${firstName.trim()}` : "";
  return [
    `👋 Welcome${greeting} to Denbegnaye AI Support!`,
    "",
    "I’m Denbegnaye’s AI assistant. Ask me anything about using the platform.",
    "",
    "I can help with:",
    "🤖 Building AI agents and workflows",
    "🧩 Templates, nodes, and integrations",
    "📚 Company Knowledge",
    "🛠️ Troubleshooting and getting started",
    "",
    "Try asking: “How do I build my first workflow?”",
    "",
    "Type your question below, or use the buttons to contact support, join the community, or visit Denbegnaye.",
    "",
    "🔒 Never share passwords, API keys, verification codes, or payment details.",
  ].join("\n");
}

function splitTelegramMessage(text, maxCharacters = MAX_TELEGRAM_MESSAGE_CHARACTERS) {
  const remainingText = text.trim();
  if (!remainingText) return [];

  const chunks = [];
  let remaining = remainingText;

  while (remaining.length > maxCharacters) {
    let splitAt = remaining.lastIndexOf("\n", maxCharacters);
    if (splitAt < Math.floor(maxCharacters / 2)) {
      splitAt = remaining.lastIndexOf(" ", maxCharacters);
    }
    if (splitAt <= 0) splitAt = maxCharacters;

    chunks.push(remaining.slice(0, splitAt).trim());
    remaining = remaining.slice(splitAt).trim();
  }

  if (remaining) chunks.push(remaining);
  return chunks;
}

function isRateLimited(chatId) {
  const now = Date.now();
  const recentRequests = (requestTimestamps.get(chatId) || []).filter(
    timestamp => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (recentRequests.length >= RATE_LIMIT_MESSAGES) {
    requestTimestamps.set(chatId, recentRequests);
    return true;
  }

  recentRequests.push(now);
  requestTimestamps.set(chatId, recentRequests);

  if (requestTimestamps.size > 1000) {
    const oldestChatId = requestTimestamps.keys().next().value;
    if (oldestChatId !== undefined) requestTimestamps.delete(oldestChatId);
  }

  return false;
}

async function requestDeepSeekAnswer(messages, supportUrl) {
  const apiKey = process.env.DEEPSEEK_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("DEEPSEEK_API_KEY is required for Telegram AI support.");
  }

  const response = await fetch("https://api.deepseek.com/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: buildDenbegnayeSupportPrompt(supportUrl) },
        ...messages,
      ],
      max_tokens: 1200,
      temperature: 0.7,
      stream: false,
    }),
    signal: AbortSignal.timeout(30_000),
  });

  if (!response.ok) {
    console.error("Telegram support AI returned an error.", {
      status: response.status,
    });
    throw new Error("The AI provider could not complete the request.");
  }

  const payload = await response.json();
  const answer = payload?.choices?.[0]?.message?.content;
  if (typeof answer !== "string" || !answer.trim()) {
    throw new Error("The AI provider returned an empty response.");
  }

  return answer.trim();
}

async function replyInChunks(ctx, text) {
  for (const chunk of splitTelegramMessage(text)) {
    await ctx.reply(chunk);
  }
}

async function startTelegramBot() {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!token) {
    throw new Error("TELEGRAM_BOT_TOKEN is required when TELEGRAM_BOT_ENABLED=true.");
  }
  if (!process.env.DEEPSEEK_API_KEY?.trim()) {
    throw new Error("DEEPSEEK_API_KEY is required when Telegram AI support is enabled.");
  }

  const links = {
    supportUrl: normalizeTelegramUrl(
      process.env.TELEGRAM_SUPPORT_URL,
      "TELEGRAM_SUPPORT_URL",
      "https://t.me/DenbegnayeAI"
    ),
    communityUrl: normalizeTelegramUrl(
      process.env.TELEGRAM_COMMUNITY_URL,
      "TELEGRAM_COMMUNITY_URL",
      "https://t.me/denbegnayecommunity"
    ),
    channelUrl: normalizeTelegramUrl(
      process.env.TELEGRAM_CHANNEL_URL,
      "TELEGRAM_CHANNEL_URL",
      "",
      true
    ),
    websiteUrl: normalizeWebsiteUrl(process.env.TELEGRAM_WEBSITE_URL),
  };
  const welcomeKeyboard = createWelcomeKeyboard(links);
  const bot = new Telegraf(token);

  bot.catch((error, ctx) => {
    console.error("Telegram bot update failed.", {
      updateId: ctx.update.update_id,
      errorName: error instanceof Error ? error.name : "UnknownError",
    });
  });

  bot.start(async ctx => {
    if (ctx.chat.type !== "private") return;
    conversations.delete(ctx.chat.id);
    await ctx.reply(buildWelcomeMessage(ctx.from?.first_name), welcomeKeyboard);
  });

  bot.command("help", async ctx => {
    if (ctx.chat.type !== "private") return;
    await ctx.reply(
      "Send a text question about Denbegnaye workflows or choose a link below. Use /new to start a fresh conversation.",
      welcomeKeyboard
    );
  });

  bot.command("new", async ctx => {
    if (ctx.chat.type !== "private") return;
    conversations.delete(ctx.chat.id);
    await ctx.reply("A new support conversation is ready. How can I help?");
  });

  bot.action("channel_link_pending", async ctx => {
    await ctx.answerCbQuery("The Denbegnaye channel link will be added soon.");
  });

  bot.on("text", async ctx => {
    if (ctx.chat.type !== "private") return;

    const text = ctx.message.text.trim();
    if (!text || text.startsWith("/")) {
      await ctx.reply("Use /start to see the support menu, or /help for instructions.");
      return;
    }

    if (text.length > MAX_INPUT_CHARACTERS) {
      await ctx.reply("Please keep your question under 4,000 characters.");
      return;
    }

    if (isRateLimited(ctx.chat.id)) {
      await ctx.reply("You’ve sent several questions recently. Please wait a minute and try again.");
      return;
    }

    const previousMessages = conversations.get(ctx.chat.id) || [];
    const nextMessages = [
      ...previousMessages,
      { role: "user", content: text },
    ].slice(-MAX_CONVERSATION_MESSAGES);

    try {
      await ctx.sendChatAction("typing");
      const answer = await requestDeepSeekAnswer(nextMessages, links.supportUrl);
      conversations.set(
        ctx.chat.id,
        [...nextMessages, { role: "assistant", content: answer }].slice(
          -MAX_CONVERSATION_MESSAGES
        )
      );
      if (conversations.size > 1000) {
        const oldestChatId = conversations.keys().next().value;
        if (oldestChatId !== undefined) conversations.delete(oldestChatId);
      }
      await replyInChunks(ctx, answer);
    } catch (error) {
      console.error("Telegram support reply failed.", {
        errorName: error instanceof Error ? error.name : "UnknownError",
      });
      await ctx.reply(
        "I’m having trouble reaching AI support right now. Please try again shortly or use the Support button in /start."
      );
    }
  });

  bot.on("message", async ctx => {
    if (ctx.chat.type === "private") {
      await ctx.reply("Please send your support question as text. Do not send passwords or API keys.");
    }
  });

  await bot.launch();

  const username = process.env.TELEGRAM_BOT_USERNAME?.trim().replace(/^@/, "");
  console.log(
    username
      ? `Denbegnaye Telegram support bot started (@${username}).`
      : "Denbegnaye Telegram support bot started."
  );

  const profileUpdates = [
    [
      "description",
      () =>
        bot.telegram.setMyDescription(
          "Official Denbegnaye AI support. Ask about building AI agents and workflows, templates, nodes, Company Knowledge, integrations, and troubleshooting. Start a chat for practical guidance. Never share passwords, API keys, or verification codes."
        ),
    ],
    [
      "short description",
      () =>
        bot.telegram.setMyShortDescription(
          "Ask about Denbegnaye agents, workflows, templates, knowledge, and integrations."
        ),
    ],
    [
      "commands",
      () =>
        bot.telegram.setMyCommands([
          { command: "start", description: "Open Denbegnaye AI Support" },
          { command: "help", description: "Get help using the support bot" },
          { command: "new", description: "Start a fresh support conversation" },
        ]),
    ],
  ];

  void Promise.allSettled(profileUpdates.map(([, update]) => update())).then(results => {
    results.forEach((result, index) => {
      if (result.status === "rejected") {
        const error = result.reason;
        console.error("Telegram bot profile update failed.", {
          setting: profileUpdates[index][0],
          errorName: error instanceof Error ? error.name : "UnknownError",
          errorCode: error?.response?.error_code,
        });
      }
    });
  });

  return bot;
}

module.exports = {
  buildWelcomeMessage,
  createWelcomeKeyboard,
  splitTelegramMessage,
  startTelegramBot,
};
