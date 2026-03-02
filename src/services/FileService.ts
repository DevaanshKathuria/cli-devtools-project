import path from "node:path";
import { promises as fs } from "node:fs";

export interface FileInfo {
  absolutePath: string;
  name: string;
  extension: string;
  sizeBytes: number;
  isDirectory: boolean;
  createdAt: string;
  modifiedAt: string;
}

export class FileService {
  async getFileInfo(inputPath: string): Promise<FileInfo> {
    const normalized = inputPath.trim();

    if (!normalized) {
      throw new Error("Path is required.");
    }

    const absolutePath = path.resolve(normalized);

    let stats;
    try {
      stats = await fs.stat(absolutePath);
    } catch (error: unknown) {
      const maybeError = error as NodeJS.ErrnoException;
      if (maybeError.code === "ENOENT") {
        throw new Error(`Path does not exist: ${absolutePath}`);
      }
      throw error;
    }

    return {
      absolutePath,
      name: path.basename(absolutePath),
      extension: path.extname(absolutePath) || "(none)",
      sizeBytes: stats.size,
      isDirectory: stats.isDirectory(),
      createdAt: stats.birthtime.toISOString(),
      modifiedAt: stats.mtime.toISOString(),
    };
  }
}
