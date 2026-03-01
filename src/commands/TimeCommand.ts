import { Command } from "commander";
import { BaseCommand } from "../core/BaseCommand.js";

interface TimeOptions {
  utc?: boolean;
  iso?: boolean;
}

export class TimeCommand extends BaseCommand {
  readonly name = "time";
  readonly description = "Show current date/time in local or UTC format.";

  protected configure(command: Command): void {
    command
      .option("--utc", "show UTC time")
      .option("--iso", "show ISO time format")
      .action(
        this.withErrorHandling((options: TimeOptions) => {
          const now = new Date();

          if (options.iso) {
            this.context.logger.plain(now.toISOString());
            return;
          }

          const output = options.utc ? now.toUTCString() : now.toLocaleString();
          this.context.logger.info(output);
        }),
      );
  }
}
