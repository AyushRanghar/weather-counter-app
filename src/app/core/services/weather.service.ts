import { Injectable, inject } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable, throwError } from "rxjs";
import { catchError, map } from "rxjs/operators";
import { environment } from "../../../environments/environment";
import { ForecastData, WeatherData } from "@core/models";

@Injectable({
  providedIn: "root",
})
export class WeatherService {
  private http = inject(HttpClient);
  private readonly apiKey = environment.weatherApiKey;
  private readonly baseUrl = environment.weatherApiBaseUrl;

  private buildParams(city: string, extra: Record<string, string> = {}) {
    return new HttpParams({
      fromObject: {
        q: city,
        appid: this.apiKey,
        units: "metric",
        ...extra,
      },
    });
  }

  getCurrentWeather(city: string) {
    return this.http
      .get<WeatherData>(`${this.baseUrl}/weather`, {
        params: this.buildParams(city),
      })
      .pipe(
        catchError((err) =>
          throwError(
            () =>
              new Error(
                err.status === 404
                  ? "City not found"
                  : "Failed to fetch weather",
              ),
          ),
        ),
      );
  }

  getForecast(city: string): Observable<ForecastData> {
    return this.http
      .get<ForecastData>(`${this.baseUrl}/forecast`, {
        params: this.buildParams(city, { cnt: "40" }),
      })
      .pipe(
        map((data) => ({
          ...data,
          list: this.processForecastData(data.list),
        })),
        catchError(() =>
          throwError(
            () => new Error("Failed to fetch forecast data. Please try again."),
          ),
        ),
      );
  }

  private processForecastData(list: any[]): any[] {
    // Group by day and get one forecast per day (at noon)
    const dailyForecasts = new Map<string, any>();

    list.forEach((item) => {
      const date = new Date(item.dt * 1000);
      const dayKey = date.toISOString().split("T")[0];

      // Prefer forecasts around noon (12:00)
      if (!dailyForecasts.has(dayKey) || item.dt_txt.includes("12:00:00")) {
        dailyForecasts.set(dayKey, item);
      }
    });

    return Array.from(dailyForecasts.values()).slice(0, 5);
  }

  getWeatherIconUrl(iconCode: string): string {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  }
}
