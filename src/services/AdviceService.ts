import axios, { AxiosInstance } from "axios";

interface AdviceResponse {
  slip: {
    id: number;
    advice: string;
  };
}

export interface Advice {
  id: number;
  text: string;
}

export class AdviceService {
  private readonly client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: "https://api.adviceslip.com",
      timeout: 10_000,
      headers: {
        Accept: "application/json",
      },
    });
  }

  async getAdvice(): Promise<Advice> {
    const response = await this.client.get<AdviceResponse>("/advice", {
      params: {
        _: Date.now(),
      },
    });

    return {
      id: response.data.slip.id,
      text: response.data.slip.advice,
    };
  }
}
