// src/config.ts throws when these are missing; tests never connect, so dummy values suffice.
process.env.DISCORD_TOKEN ??= "test-token";
process.env.DATABASE_URL ??= "mysql://test:test@localhost:3306/test";
