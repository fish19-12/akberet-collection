const assert = require("node:assert/strict");
const test = require("node:test");
const { buildDenbegnayeSupportPrompt } = require("./denbegnayeSupportPrompt");
const {
  buildWelcomeMessage,
  createWelcomeKeyboard,
  splitTelegramMessage,
} = require("./telegramBot");

test("welcome menu includes the support, community, channel, and website actions", () => {
  const menu = createWelcomeKeyboard({
    supportUrl: "https://t.me/DenbegnayeAI",
    communityUrl: "https://t.me/denbegnayecommunity",
    channelUrl: null,
    websiteUrl: "https://denbegnaye.com/",
  });
  const buttons = menu.reply_markup.inline_keyboard.flat();

  assert.deepEqual(
    buttons.map(button => button.text),
    [
      "💬 Support",
      "👥 Join community",
      "📢 Join Denbegnaye channel",
      "🌐 Visit Denbegnaye",
    ]
  );
  assert.equal(buttons[0].url, "https://t.me/DenbegnayeAI");
  assert.equal(buttons[1].url, "https://t.me/denbegnayecommunity");
  assert.equal(buttons[2].callback_data, "channel_link_pending");
  assert.equal(buttons[3].url, "https://denbegnaye.com/");
});

test("configured channel URL turns the placeholder channel button into a link", () => {
  const menu = createWelcomeKeyboard({
    supportUrl: "https://t.me/DenbegnayeAI",
    communityUrl: "https://t.me/denbegnayecommunity",
    channelUrl: "https://t.me/denbegnaye",
    websiteUrl: "https://denbegnaye.com/",
  });
  const channelButton = menu.reply_markup.inline_keyboard.flat()[2];

  assert.equal(channelButton.url, "https://t.me/denbegnaye");
  assert.equal(channelButton.callback_data, undefined);
});

test("welcome message greets the user and includes a secret-sharing warning", () => {
  const message = buildWelcomeMessage("Amanuel");

  assert.match(message, /Welcome, Amanuel to Denbegnaye AI Support/);
  assert.match(message, /Ask me anything about using the platform/);
  assert.match(message, /Building AI agents and workflows/);
  assert.match(message, /Templates, nodes, and integrations/);
  assert.match(message, /Company Knowledge/);
  assert.match(message, /Troubleshooting and getting started/);
  assert.match(message, /never share passwords, API keys, verification codes, or payment details/i);
});

test("support knowledge includes verified founders, page guidance, and configured support URL", () => {
  const prompt = buildDenbegnayeSupportPrompt("https://t.me/DenbegnayeAI");

  assert.match(prompt, /Fiseha Lidetu and Awoke Zemenu Getahun/);
  assert.match(prompt, /privacy-policy/);
  assert.match(prompt, /Seller Center/);
  assert.match(prompt, /Official Telegram support URL: https:\/\/t\.me\/DenbegnayeAI/);
});

test("long AI responses are split into Telegram-sized messages without losing text", () => {
  const text = `${"a".repeat(4000)}b`;
  const chunks = splitTelegramMessage(text);

  assert.equal(chunks.length, 2);
  assert.ok(chunks.every(chunk => chunk.length <= 4000));
  assert.equal(chunks.join(""), text);
});
