#!/usr/bin/env node
// Inicia o servidor MCP Chrome DevTools.
// - Localmente: usa o Google Chrome instalado na máquina (janela visível).
// - Na nuvem (Claude Code on the web): usa o Chromium pré-instalado, em modo headless.
import { existsSync } from "node:fs";
import { spawn } from "node:child_process";

const VERSION = "1.13.0";
const CLOUD_CHROMIUM = "/opt/pw-browsers/chromium";

const args = ["-y", `chrome-devtools-mcp@${VERSION}`, "--isolated"];
if (existsSync(CLOUD_CHROMIUM)) {
  args.push(
    "--headless",
    `--executablePath=${CLOUD_CHROMIUM}`,
    "--chromeArg=--no-sandbox",
  );
}
args.push(...process.argv.slice(2));

const child = spawn(process.platform === "win32" ? "npx.cmd" : "npx", args, {
  stdio: "inherit",
  shell: process.platform === "win32",
});
child.on("exit", (code, signal) => process.exit(signal ? 1 : (code ?? 0)));
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => child.kill(sig));
