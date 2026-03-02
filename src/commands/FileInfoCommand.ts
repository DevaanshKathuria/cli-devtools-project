import { Command } from "commander";
import { BaseCommand } from "../core/BaseCommand.js";
import { formatDate, formatFileSize } from "../utils/formatters.js";

interface FileInfoOptions {
  json?: boolean;
}

export class FileInfoCommand extends BaseCommand {
  readonly name = "fileinfo <targetPath>";
  readonly description = "Display metadata for a file or directory path.";

  protected configure(command: Command): void {
    command
      .option("--json", "output raw JSON")
      .action(
        this.withErrorHandling(async (targetPath: string, options: FileInfoOptions) => {
          const info = await this.context.fileService.getFileInfo(targetPath);

          if (options.json) {
            this.context.logger.plain(JSON.stringify(info, null, 2));
            return;
          }

          this.context.logger.plain(`Path: ${info.absolutePath}`);
          this.context.logger.plain(`Type: ${info.isDirectory ? "Directory" : "File"}`);
          this.context.logger.plain(`Name: ${info.name}`);
          this.context.logger.plain(`Extension: ${info.extension}`);
          this.context.logger.plain(`Size: ${formatFileSize(info.sizeBytes)}`);
          this.context.logger.plain(`Created: ${formatDate(info.createdAt)}`);
          this.context.logger.plain(`Modified: ${formatDate(info.modifiedAt)}`);
        }),
      );
  }
}
