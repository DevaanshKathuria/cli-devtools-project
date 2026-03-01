import { randomUUID } from "node:crypto";
import { Command } from "commander";
import { BaseCommand } from "../core/BaseCommand.js";

interface UuidOptions {
  count: number;
}

export class UuidCommand extends BaseCommand {
  readonly name = "uuid";
  readonly description = "Generate one or more random UUIDs.";

  protected configure(command: Command): void {
    command
      .option(
        "-c, --count <count>",
        "number of UUIDs to generate (1-20)",
        (value: string) => Number.parseInt(value, 10),
        1,
      )
      .action(
        this.withErrorHandling((options: UuidOptions) => {
          if (!Number.isInteger(options.count) || options.count < 1 || options.count > 20) {
            throw new Error("Count must be an integer between 1 and 20.");
          }

          for (let i = 0; i < options.count; i += 1) {
            this.context.logger.plain(randomUUID());
          }
        }),
      );
  }
}
