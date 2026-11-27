# Newsletter com IA

Projeto de uma newsletter gerada com ajuda de Inteligência Artificial.

## Objetivo

Automatizar a curadoria, escrita e envio de uma newsletter usando IA.

## Status

🚧 Em desenvolvimento.

## Como rodar

Precisa do Node.js 20 ou mais recente.

```bash
npm install
npm run dev
```

Depois abra http://localhost:3000.

## Ferramentas para agentes

O projeto inclui o MCP [Chrome DevTools](https://github.com/ChromeDevTools/chrome-devtools-mcp), configurado em `.mcp.json`. Com ele, o Claude Code consegue abrir páginas, inspecionar o DOM, ler o console e a rede, tirar screenshots e medir performance.

- **Localmente:** usa o Google Chrome instalado na máquina (precisa de Node.js 20+).
- **Na nuvem:** usa o Chromium do ambiente, em modo headless.

Ao abrir o projeto pela primeira vez, o Claude Code pede para aprovar o servidor `chrome-devtools`.

O projeto também inclui a skill [`vercel-react-best-practices`](https://github.com/vercel-labs/agent-skills), em `.claude/skills/`. Ela traz 70 regras de performance de React e Next.js, mantidas pela Vercel, que o Claude Code segue ao escrever ou revisar código React.
