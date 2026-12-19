import "@sapphire/plugin-subcommands/register";
import { SapphireClient } from "@sapphire/framework";
import { GatewayIntentBits } from "discord.js";
import { DISCORD_TOKEN } from "./config";
import { runMigrations } from "./lib/db";
import { startActivityTracking } from "./lib/services/activity";
import { startTeamMemberSync } from "./lib/services/team-members";

async function main(): Promise<void> {
    await runMigrations();
    startActivityTracking();
    startTeamMemberSync();

    const client = new SapphireClient({
        intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
        baseUserDirectory: import.meta.dir,
        loadMessageCommandListeners: false,
    });

    await client.login(DISCORD_TOKEN);
}

main().catch((error) => {
    console.error("Failed to start:", error);
    process.exit(1);
});
