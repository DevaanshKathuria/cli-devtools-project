import { Command } from "commander";
import { BaseCommand } from "../core/BaseCommand.js";
import { formatDate } from "../utils/formatters.js";

interface GitHubUserOptions {
  json?: boolean;
}

export class GitHubUserCommand extends BaseCommand {
  readonly name = "github-user <username>";
  readonly description = "Fetch GitHub profile details for a username.";

  protected configure(command: Command): void {
    command
      .option("--json", "output raw JSON")
      .action(
        this.withErrorHandling(async (username: string, options: GitHubUserOptions) => {
          const user = await this.context.githubService.getUser(username);

          if (options.json) {
            this.context.logger.plain(JSON.stringify(user, null, 2));
            return;
          }

          this.context.logger.plain(`Username: ${user.login}`);
          this.context.logger.plain(`Name: ${user.name ?? "(not set)"}`);
          this.context.logger.plain(`Bio: ${user.bio ?? "(not set)"}`);
          this.context.logger.plain(`Public repos: ${user.public_repos}`);
          this.context.logger.plain(`Followers: ${user.followers}`);
          this.context.logger.plain(`Following: ${user.following}`);
          this.context.logger.plain(`Profile: ${user.html_url}`);
          this.context.logger.plain(`Created: ${formatDate(user.created_at)}`);
        }),
      );
  }
}
