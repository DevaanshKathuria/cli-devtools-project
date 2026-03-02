import { Command } from "commander";
import { BaseCommand } from "../core/BaseCommand.js";
import { formatDate } from "../utils/formatters.js";

interface TodoListOptions {
  all?: boolean;
}

export class TodoListCommand extends BaseCommand {
  readonly name = "todo-list";
  readonly description = "List pending todos (or all with --all).";

  protected configure(command: Command): void {
    command
      .option("--all", "include completed todos")
      .action(
        this.withErrorHandling(async (options: TodoListOptions) => {
          const todos = await this.context.todoService.list();
          const filtered = options.all ? todos : todos.filter((item) => !item.done);

          if (filtered.length === 0) {
            this.context.logger.warn("No matching todos found.");
            return;
          }

          filtered
            .sort((left, right) => left.id - right.id)
            .forEach((item) => {
              const status = item.done ? "done" : "open";
              const completedAt = item.completedAt ? ` | completed ${formatDate(item.completedAt)}` : "";
              this.context.logger.plain(
                `#${item.id} [${status}] ${item.title} | created ${formatDate(item.createdAt)}${completedAt}`,
              );
            });
        }),
      );
  }
}
