import { Command } from "commander";
import { BaseCommand } from "../core/BaseCommand.js";

export class TodoAddCommand extends BaseCommand {
  readonly name = "todo-add <task>";
  readonly description = "Add a new todo item to local storage.";

  protected configure(command: Command): void {
    command.action(
      this.withErrorHandling(async (task: string) => {
        const todo = await this.context.todoService.add(task);
        this.context.logger.success(`Added todo #${todo.id}: ${todo.title}`);
        this.context.logger.info(`Storage: ${this.context.todoService.storagePath}`);
      }),
    );
  }
}
