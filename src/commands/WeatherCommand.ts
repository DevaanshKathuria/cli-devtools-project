import { Command } from "commander";
import { BaseCommand } from "../core/BaseCommand.js";
import { formatDate } from "../utils/formatters.js";

interface WeatherOptions {
  fahrenheit?: boolean;
  json?: boolean;
}

export class WeatherCommand extends BaseCommand {
  readonly name = "weather <city>";
  readonly description = "Get current weather for a city via Open-Meteo.";

  protected configure(command: Command): void {
    command
      .option("-f, --fahrenheit", "display temperature in Fahrenheit")
      .option("--json", "output raw JSON")
      .action(
        this.withErrorHandling(async (city: string, options: WeatherOptions) => {
          const weather = await this.context.weatherService.getCurrentWeather(city);

          if (options.json) {
            this.context.logger.plain(JSON.stringify(weather, null, 2));
            return;
          }

          const condition = this.context.weatherService.describeWeatherCode(weather.weatherCode);
          const temp = options.fahrenheit
            ? `${this.celsiusToFahrenheit(weather.temperatureC).toFixed(1)}°F`
            : `${weather.temperatureC.toFixed(1)}°C`;
          const feelsLike = options.fahrenheit
            ? `${this.celsiusToFahrenheit(weather.feelsLikeC).toFixed(1)}°F`
            : `${weather.feelsLikeC.toFixed(1)}°C`;

          const locationParts = [weather.locationName, weather.region, weather.country].filter(Boolean);

          this.context.logger.plain(`Location: ${locationParts.join(", ")}`);
          this.context.logger.plain(`Condition: ${condition}`);
          this.context.logger.plain(`Temperature: ${temp}`);
          this.context.logger.plain(`Feels like: ${feelsLike}`);
          this.context.logger.plain(`Wind: ${weather.windSpeedKmh.toFixed(1)} km/h`);
          this.context.logger.plain(`Observed at: ${formatDate(weather.observedAt)}`);
          this.context.logger.plain(`Timezone: ${weather.timezone}`);
        }),
      );
  }

  private celsiusToFahrenheit(celsius: number): number {
    return (celsius * 9) / 5 + 32;
  }
}
