"""Telegram chatbot on free LLM APIs, with per-chat memory.

Run:  TELEGRAM_BOT_TOKEN=123:abc python bot.py
Env:  TELEGRAM_BOT_TOKEN (from @BotFather), FREE_LLM_BASE_URL, FREE_LLM_API_KEY,
      FREE_LLM_MODEL, BOT_SYSTEM_PROMPT (optional), BOT_ALLOWED_USERS (optional,
      comma-separated Telegram user ids; empty = anyone can talk to the bot)
Commands: /start, /reset (forget the conversation)
"""
import logging
import os
from collections import defaultdict, deque

from openai import AsyncOpenAI
from telegram import Update
from telegram.constants import ChatAction
from telegram.ext import Application, CommandHandler, ContextTypes, MessageHandler, filters

client = AsyncOpenAI(
    base_url=os.environ.get("FREE_LLM_BASE_URL", "http://localhost:4000/v1"),
    api_key=os.environ.get("FREE_LLM_API_KEY", "missing-key"),
)
MODEL = os.environ.get("FREE_LLM_MODEL", "auto")
SYSTEM = os.environ.get("BOT_SYSTEM_PROMPT", "You are a helpful, concise assistant in a Telegram chat.")
ALLOWED = {int(x) for x in os.environ.get("BOT_ALLOWED_USERS", "").split(",") if x.strip()}
MEMORY_TURNS = 12

history: dict[int, deque] = defaultdict(lambda: deque(maxlen=MEMORY_TURNS * 2))
logging.basicConfig(format="%(asctime)s %(levelname)s %(message)s", level=logging.INFO)


def allowed(update: Update) -> bool:
    return not ALLOWED or (update.effective_user and update.effective_user.id in ALLOWED)


async def start(update: Update, _: ContextTypes.DEFAULT_TYPE) -> None:
    await update.message.reply_text("Hi! Send me a message. /reset clears our conversation.")


async def reset(update: Update, _: ContextTypes.DEFAULT_TYPE) -> None:
    history.pop(update.effective_chat.id, None)
    await update.message.reply_text("Conversation cleared.")


async def chat(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not allowed(update):
        return
    chat_id = update.effective_chat.id
    await context.bot.send_chat_action(chat_id, ChatAction.TYPING)
    turns = history[chat_id]
    turns.append({"role": "user", "content": update.message.text})
    try:
        r = await client.chat.completions.create(
            model=MODEL, messages=[{"role": "system", "content": SYSTEM}, *turns], temperature=0.6
        )
        answer = (r.choices[0].message.content or "").strip() or "…"
    except Exception as e:  # rate limit, network: tell the user instead of going silent
        logging.warning("LLM error: %s", e)
        turns.pop()
        await update.message.reply_text("The free model is busy, try again in a minute.")
        return
    turns.append({"role": "assistant", "content": answer})
    for i in range(0, len(answer), 4000):  # Telegram limit is 4096 characters
        await update.message.reply_text(answer[i : i + 4000])


def main() -> None:
    app = Application.builder().token(os.environ["TELEGRAM_BOT_TOKEN"]).build()
    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("reset", reset))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, chat))
    app.run_polling()


if __name__ == "__main__":
    main()
