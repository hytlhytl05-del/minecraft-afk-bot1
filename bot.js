
const mineflayer = require('@wp2508/mineflayer');

function startBot() {
  const bot = mineflayer.createBot({
    host: 'duda.mcsh.gg',
    port: 25565,
    username: 'AFK_Bot',
    auth: 'offline'
  });

  bot.on('login', () => {
    console.log('Bot logged in!');
  });

  bot.on('end', () => {
    console.log('Disconnected. Reconnecting in 15 seconds...');
    setTimeout(startBot, 15000);
  });

  bot.on('error', (err) => {
    console.log('Bot error:', err.message);
  });
}

startBot();
