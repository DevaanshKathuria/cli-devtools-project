#!/usr/bin/env node

import { Command } from "commander";
import { AdviceCommand } from "./commands/AdviceCommand.js";
import { CalcCommand } from "./commands/CalcCommand.js";
import { FileInfoCommand } from "./commands/FileInfoCommand.js";
import { GitHubReposCommand } from "./commands/GitHubReposCommand.js";
import { GitHubUserCommand } from "./commands/GitHubUserCommand.js";
import { GreetCommand } from "./commands/GreetCommand.js";
import { TimeCommand } from "./commands/TimeCommand.js";
import { TodoAddCommand } from "./commands/TodoAddCommand.js";
import { TodoDoneCommand } from "./commands/TodoDoneCommand.js";
import { TodoListCommand } from "./commands/TodoListCommand.js";
import { UuidCommand } from "./commands/UuidCommand.js";
import { WeatherCommand } from "./commands/WeatherCommand.js";
import { CLIContext } from "./core/CLIContext.js";
import { CommandRegistry } from "./core/CommandRegistry.js";
import { Logger } from "./core/Logger.js";
import { AdviceService } from "./services/AdviceService.js";
import { FileService } from "./services/FileService.js";
import { GitHubService } from "./services/GitHubService.js";
import { TodoService } from "./services/TodoService.js";
import { WeatherService } from "./services/WeatherService.js";
import { toErrorMessage } from "./utils/errors.js";

const logger = new Logger();

const context: CLIContext = {
  logger,
  githubService: new GitHubService(),
  weatherService: new WeatherService(),
  adviceService: new AdviceService(),
  fileService: new FileService(),
  todoService: new TodoService(),
};

const program = new Command();

program
  .name("mycli")
  .description("Developer utility CLI with local tools and API integrations")
  .version("1.0.0")
  .showHelpAfterError();

const registry = new CommandRegistry(program, [
  new GreetCommand(context),
  new TimeCommand(context),
  new FileInfoCommand(context),
  new CalcCommand(context),
  new UuidCommand(context),
  new TodoAddCommand(context),
  new TodoListCommand(context),
  new TodoDoneCommand(context),
  new GitHubUserCommand(context),
  new GitHubReposCommand(context),
  new WeatherCommand(context),
  new AdviceCommand(context),
]);

registry.registerAll();

program.parseAsync(process.argv).catch((error: unknown) => {
  logger.error(toErrorMessage(error));
  process.exit(1);
});
