import { AdviceService } from "../services/AdviceService.js";
import { FileService } from "../services/FileService.js";
import { GitHubService } from "../services/GitHubService.js";
import { TodoService } from "../services/TodoService.js";
import { WeatherService } from "../services/WeatherService.js";
import { Logger } from "./Logger.js";

export interface CLIContext {
  logger: Logger;
  githubService: GitHubService;
  weatherService: WeatherService;
  adviceService: AdviceService;
  fileService: FileService;
  todoService: TodoService;
}
