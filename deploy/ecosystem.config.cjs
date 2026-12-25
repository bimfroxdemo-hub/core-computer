// pm2 process file:  pm2 start deploy/ecosystem.config.cjs
module.exports = {
  apps: [
    {
      name: "core-api",
      script: "server/index.js",
      env: { NODE_ENV: "production" },
      max_memory_restart: "300M",
    },
  ],
};
