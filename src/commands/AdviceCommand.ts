import { Command } from "commander";
import { BaseCommand } from "../core/BaseCommand.js";

interface AdviceOptions {
  count: number;
}

export class AdviceCommand extends BaseCommand {
  readonly name = "advice";
  readonly description = "Fetch practical advice from the Advice Slip API.";

  protected configure(command: Command): void {
    command
      .option(
        "-c, --count <count>",
        "number of advice slips to fetch (1-5)",
        (value: string) => Number.parseInt(value, 10),
        1,
      )
      .action(
        this.withErrorHandling(async (options: AdviceOptions) => {
          if (!Number.isInteger(options.count) || options.count < 1 || options.count > 5) {
            throw new Error("Count must be an integer between 1 and 5.");
          }

          for (let i = 0; i < options.count; i += 1) {
            const advice = await this.context.adviceService.getAdvice();
            this.context.logger.plain(`${i + 1}. [#${advice.id}] ${advice.text}`);
          }
        }),
      );
  }
}
