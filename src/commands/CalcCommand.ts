import { Command } from "commander";
import { BaseCommand } from "../core/BaseCommand.js";

const SUPPORTED_OPERATORS = new Set(["+", "-", "*", "/", "%", "^"]);

export class CalcCommand extends BaseCommand {
  readonly name = "calc <a> <operator> <b>";
  readonly description = "Run a quick math operation.";

  protected configure(command: Command): void {
    command.action(
      this.withErrorHandling((a: string, operator: string, b: string) => {
        const left = Number(a);
        const right = Number(b);

        if (!Number.isFinite(left) || !Number.isFinite(right)) {
          throw new Error("Both values must be valid numbers.");
        }

        if (!SUPPORTED_OPERATORS.has(operator)) {
          throw new Error("Operator must be one of: +, -, *, /, %, ^");
        }

        if (operator === "/" && right === 0) {
          throw new Error("Division by zero is not allowed.");
        }

        const result = this.compute(left, operator, right);
        this.context.logger.success(`${left} ${operator} ${right} = ${result}`);
      }),
    );
  }

  private compute(left: number, operator: string, right: number): number {
    switch (operator) {
      case "+":
        return left + right;
      case "-":
        return left - right;
      case "*":
        return left * right;
      case "/":
        return left / right;
      case "%":
        return left % right;
      case "^":
        return left ** right;
      default:
        throw new Error("Unsupported operator.");
    }
  }
}
