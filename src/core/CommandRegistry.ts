import { Command } from "commander";
import { BaseCommand } from "./BaseCommand.js";

export class CommandRegistry {
  constructor(
    private readonly program: Command,
    private readonly commands: BaseCommand[],
  ) {}

  registerAll(): void {
    this.commands.forEach((command) => command.register(this.program));
  }
}
