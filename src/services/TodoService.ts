import os from "node:os";
import path from "node:path";
import { promises as fs } from "node:fs";

export interface TodoItem {
  id: number;
  title: string;
  done: boolean;
  createdAt: string;
  completedAt?: string;
}

export class TodoService {
  private readonly filePath: string;

  constructor(filePath = path.join(os.homedir(), ".mycli_todos.json")) {
    this.filePath = filePath;
  }

  get storagePath(): string {
    return this.filePath;
  }

  async add(title: string): Promise<TodoItem> {
    const trimmed = title.trim();

    if (!trimmed) {
      throw new Error("Todo text cannot be empty.");
    }

    const todos = await this.readTodos();
    const nextId = todos.length === 0 ? 1 : Math.max(...todos.map((item) => item.id)) + 1;
    const item: TodoItem = {
      id: nextId,
      title: trimmed,
      done: false,
      createdAt: new Date().toISOString(),
    };

    todos.push(item);
    await this.writeTodos(todos);
    return item;
  }

  async list(): Promise<TodoItem[]> {
    return this.readTodos();
  }

  async markDone(id: number): Promise<TodoItem> {
    if (!Number.isInteger(id) || id < 1) {
      throw new Error("Todo id must be a positive integer.");
    }

    const todos = await this.readTodos();
    const target = todos.find((item) => item.id === id);

    if (!target) {
      throw new Error(`Todo with id ${id} was not found.`);
    }

    if (!target.done) {
      target.done = true;
      target.completedAt = new Date().toISOString();
      await this.writeTodos(todos);
    }

    return target;
  }

  private async readTodos(): Promise<TodoItem[]> {
    await this.ensureStorage();
    const content = await fs.readFile(this.filePath, "utf8");

    try {
      const parsed = JSON.parse(content) as unknown;
      if (!Array.isArray(parsed)) {
        return [];
      }

      return parsed.filter(this.isTodoItem);
    } catch {
      return [];
    }
  }

  private async writeTodos(todos: TodoItem[]): Promise<void> {
    await fs.writeFile(this.filePath, `${JSON.stringify(todos, null, 2)}\n`, "utf8");
  }

  private async ensureStorage(): Promise<void> {
    try {
      await fs.access(this.filePath);
    } catch {
      await fs.writeFile(this.filePath, "[]\n", "utf8");
    }
  }

  private isTodoItem(value: unknown): value is TodoItem {
    if (!value || typeof value !== "object") {
      return false;
    }

    const candidate = value as Partial<TodoItem>;

    return (
      typeof candidate.id === "number" &&
      typeof candidate.title === "string" &&
      typeof candidate.done === "boolean" &&
      typeof candidate.createdAt === "string"
    );
  }
}
