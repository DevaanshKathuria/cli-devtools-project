import { Command } from "commander";
import { CLIContext } from "./CLIContext.js";
import { toErrorMessage } from "../utils/errors.js";

export abstract class BaseCommand {
  abstract readonly name: string;
  abstract readonly description: string;

  constructor(protected readonly context: CLIContext) {}

  register(program: Command): void {
    const command = program.command(this.name).description(this.description);
    this.configure(command);
  }

  protected abstract configure(command: Command): void;

  protected withErrorHandling<TArgs extends unknown[]>(
    handler: (...args: TArgs) => Promise<void> | void,
  ): (...args: TArgs) => Promise<void> {
    return async (...args: TArgs): Promise<void> => {
      try {
        await handler(...args);
      } catch (error: unknown) {
        this.context.logger.error(toErrorMessage(error));
        process.exitCode = 1;
      }
    };
  }
}
