import axios from "axios";

export function toErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 429) {
      return "Rate limit hit. Please try again in a few minutes.";
    }

    if (error.response) {
      return `Request failed with status ${error.response.status}: ${error.message}`;
    }

    return `Network error: ${error.message}`;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred.";
}
