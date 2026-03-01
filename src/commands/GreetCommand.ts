import { Command } from "commander";
import { BaseCommand } from "../core/BaseCommand.js";

export class GreetCommand extends BaseCommand {
  readonly name = "greet <name>";
  readonly description = "Print a personalized greeting.";

  protected configure(command: Command): void {
    command
      .option("-u, --upper", "convert the name to uppercase")
      .action(
        this.withErrorHandling((name: string, options: { upper?: boolean }) => {
          const finalName = options.upper ? name.toUpperCase() : name;
          this.context.logger.success(`Hello, ${finalName}!`);
        }),
      );
  }
}
