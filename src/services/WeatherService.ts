import axios, { AxiosInstance } from "axios";

interface GeocodingResult {
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

interface GeocodingResponse {
  results?: GeocodingResult[];
}

interface ForecastResponse {
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
  };
}

export interface CurrentWeather {
  locationName: string;
  country: string;
  region?: string;
  timezone: string;
  observedAt: string;
  temperatureC: number;
  feelsLikeC: number;
  windSpeedKmh: number;
  weatherCode: number;
}

export class WeatherService {
  private readonly geocodingClient: AxiosInstance;
  private readonly forecastClient: AxiosInstance;

  constructor() {
    this.geocodingClient = axios.create({
      baseURL: "https://geocoding-api.open-meteo.com/v1",
      timeout: 10_000,
    });

    this.forecastClient = axios.create({
      baseURL: "https://api.open-meteo.com/v1",
      timeout: 10_000,
    });
  }

  async getCurrentWeather(city: string): Promise<CurrentWeather> {
    const normalized = city.trim();

    if (!normalized) {
      throw new Error("City is required.");
    }

    const location = await this.resolveCity(normalized);
    const forecast = await this.forecastClient.get<ForecastResponse>("/forecast", {
      params: {
        latitude: location.latitude,
        longitude: location.longitude,
        timezone: "auto",
        current:
          "temperature_2m,apparent_temperature,weather_code,wind_speed_10m",
      },
    });

    return {
      locationName: location.name,
      country: location.country,
      region: location.admin1,
      timezone: location.timezone,
      observedAt: forecast.data.current.time,
      temperatureC: forecast.data.current.temperature_2m,
      feelsLikeC: forecast.data.current.apparent_temperature,
      windSpeedKmh: forecast.data.current.wind_speed_10m,
      weatherCode: forecast.data.current.weather_code,
    };
  }

  describeWeatherCode(code: number): string {
    const map: Record<number, string> = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Depositing rime fog",
      51: "Light drizzle",
      53: "Moderate drizzle",
      55: "Dense drizzle",
      61: "Slight rain",
      63: "Moderate rain",
      65: "Heavy rain",
      71: "Slight snow",
      73: "Moderate snow",
      75: "Heavy snow",
      80: "Rain showers",
      81: "Moderate rain showers",
      82: "Violent rain showers",
      95: "Thunderstorm",
      96: "Thunderstorm with slight hail",
      99: "Thunderstorm with heavy hail",
    };

    return map[code] ?? "Unknown conditions";
  }

  private async resolveCity(city: string): Promise<GeocodingResult> {
    const response = await this.geocodingClient.get<GeocodingResponse>("/search", {
      params: {
        name: city,
        count: 1,
        language: "en",
        format: "json",
      },
    });

    const first = response.data.results?.[0];

    if (!first) {
      throw new Error(`No matching city found for "${city}".`);
    }

    return first;
  }
}
