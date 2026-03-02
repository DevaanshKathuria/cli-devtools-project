import { Command } from "commander";
import { BaseCommand } from "../core/BaseCommand.js";

export class TodoDoneCommand extends BaseCommand {
  readonly name = "todo-done <id>";
  readonly description = "Mark a todo as completed by id.";

  protected configure(command: Command): void {
    command.action(
      this.withErrorHandling(async (idInput: string) => {
        const id = Number.parseInt(idInput, 10);

        if (!Number.isInteger(id) || id < 1) {
          throw new Error("Todo id must be a positive integer.");
        }

        const updated = await this.context.todoService.markDone(id);
        this.context.logger.success(`Completed todo #${updated.id}: ${updated.title}`);
      }),
    );
  }
}
