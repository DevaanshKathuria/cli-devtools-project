# mycli - SESD Workshop 2 CLI Project

A fully functional CLI tool built with **Node.js + TypeScript** using **Object-Oriented Programming** principles.

## Features

- OOP command architecture (`BaseCommand`, `CommandRegistry`, service classes)
- 12 custom commands
- 3 API integrations (GitHub, Open-Meteo, Advice Slip)
- Colored output with `chalk`
- Built-in help descriptions with `commander`
- Command options/flags and input validation
- Version command via `mycli --version`

## API Integrations

1. **GitHub API**
   - `github-user <username>`
   - `github-repos <username> --limit <n>`
2. **Open-Meteo API**
   - `weather <city>`
3. **Advice Slip API**
   - `advice`

## Setup Instructions

```bash
npm install
npm run build
```

Run locally:

```bash
npm start -- --help
```

For development mode:

```bash
npm run dev -- --help
```

## Available Commands

1. `mycli greet <name> [--upper]` - Print a personalized greeting.
2. `mycli time [--utc] [--iso]` - Show current time.
3. `mycli fileinfo <targetPath> [--json]` - Show file/folder metadata.
4. `mycli calc <a> <operator> <b>` - Quick calculator (`+ - * / % ^`).
5. `mycli uuid [--count <n>]` - Generate UUID(s).
6. `mycli todo-add <task>` - Add a todo item.
7. `mycli todo-list [--all]` - List todo items.
8. `mycli todo-done <id>` - Mark a todo as done.
9. `mycli github-user <username> [--json]` - Fetch GitHub user profile info.
10. `mycli github-repos <username> [--limit <n>] [--json]` - List recent repos.
11. `mycli weather <city> [--fahrenheit] [--json]` - Current weather for a city.
12. `mycli advice [--count <n>]` - Fetch advice from Advice Slip API.

## Example Usage

```bash
npm run dev -- greet Devaansh --upper
npm run dev -- calc 12 * 8
npm run dev -- github-user torvalds
npm run dev -- github-repos torvalds --limit 3
npm run dev -- weather "New York" --fahrenheit
npm run dev -- advice --count 2
npm run dev -- todo-add "Finish CLI submission"
npm run dev -- todo-list --all
```

## Project Structure

```text
src/
  commands/       # Command classes
  core/           # Base command, registry, logger, context
  services/       # API/local service classes
  utils/          # Error + formatting utilities
  index.ts        # CLI entry point
```

## Notes

- Todo data is stored locally at: `~/.mycli_todos.json`
- This project is ready to push to GitHub for submission.
