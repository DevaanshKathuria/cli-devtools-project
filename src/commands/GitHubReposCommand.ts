import { Command } from "commander";
import { BaseCommand } from "../core/BaseCommand.js";
import { formatDate } from "../utils/formatters.js";

interface GitHubReposOptions {
  limit: number;
  json?: boolean;
}

export class GitHubReposCommand extends BaseCommand {
  readonly name = "github-repos <username>";
  readonly description = "List recent repositories for a GitHub user.";

  protected configure(command: Command): void {
    command
      .option(
        "-l, --limit <limit>",
        "max repositories to return (1-30)",
        (value: string) => Number.parseInt(value, 10),
        5,
      )
      .option("--json", "output raw JSON")
      .action(
        this.withErrorHandling(async (username: string, options: GitHubReposOptions) => {
          if (!Number.isInteger(options.limit) || options.limit < 1 || options.limit > 30) {
            throw new Error("Limit must be an integer between 1 and 30.");
          }

          const repos = await this.context.githubService.getRepos(username, options.limit);

          if (options.json) {
            this.context.logger.plain(JSON.stringify(repos, null, 2));
            return;
          }

          if (repos.length === 0) {
            this.context.logger.warn("No repositories found.");
            return;
          }

          repos.forEach((repo, index) => {
            this.context.logger.plain(
              `${index + 1}. ${repo.name} | lang: ${repo.language ?? "n/a"} | stars: ${repo.stargazers_count} | forks: ${repo.forks_count}`,
            );
            this.context.logger.plain(`   ${repo.html_url}`);
            this.context.logger.plain(`   Updated: ${formatDate(repo.updated_at)}`);
          });
        }),
      );
  }
}
