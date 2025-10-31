import { beginCell, toNano } from "@ton/core";
import dotenv from "dotenv";
import qs from "qs";
import { Telegraf } from "telegraf";

dotenv.config();

const bot = new Telegraf(process.env.TG_BOT_TOKEN!);

bot.start((ctx) =>
  ctx.reply("Welcome to our counter app!", {
    reply_markup: {
      keyboard: [
        ["Increment by 5"],
        ["Deposit 1 TON"],
        ["Withdraw 0.7 TON"],
      ],
    },
  })
);

bot.hears("Increment by 5", (ctx) => {
  const msg_body = beginCell() 
    .storeUint(1, 32)
    .storeUint(5, 32)
    .endCell();
  
  let link = `https://app.tonkeeper.com/transfer/${
    process.env.SC_ADDRESS
  }?${qs.stringify({
    amount: toNano("0.05").toString(10),
    // text: "Increment counter by 5",
    bin: msg_body.toBoc({ idx: false }).toString("base64"),
  })}`;

  ctx.reply("To increment counter by 5, please sign a transaction:", {
    reply_markup: {
      inline_keyboard: [
        [{
          text: "Sign transaction",
          url: link,
        }]
      ]
    }
  });
  
});
bot.hears("Deposit 1 TON", (ctx) => {
  const msg_body = beginCell().storeUint(2, 32).endCell();
  
  let link = `https://app.tonkeeper.com/transfer/${
    process.env.SC_ADDRESS
  }?${qs.stringify({
    amount: toNano(1).toString(10),
    // text: "Increment counter by 5",
    bin: msg_body.toBoc({ idx: false }).toString("base64"),
  })}`;

  ctx.reply("To deposit 1 TON please sign a transaction:", {
    reply_markup: {
      inline_keyboard: [
        [{
          text: "Sign transaction",
          url: link,
        }]
      ]
    }
  });
});

bot.hears ("Withdraw 0.7 TON", (ctx) => {
  const msg_body = beginCell().storeUint(3, 32).storeCoins(toNano("0.7")).endCell();

  let link = `https://app.tonkeeper.com/transfer/${
    process.env.SC_ADDRESS
  }?${qs.stringify({
    amount: toNano("0.05").toString(10),
    // text: "Withdraw 0.7 TON",
    bin: msg_body.toBoc({ idx: false }).toString("base64"), 
  })}`;

  ctx.reply("To withdraw 0.7 TON please sign a transaction:", {
    reply_markup: {
      inline_keyboard: [
        [{
          text: "Sign transaction",
          url: link,
        }]
      ]
    }
  });
});

bot.launch();

// Enable graceful stop
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop ("SIGTERM"));
