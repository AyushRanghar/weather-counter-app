import { Component, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Store } from "@ngrx/store";
import { toSignal } from "@angular/core/rxjs-interop";
import * as WeatherActions from "@store/weather/weather.actions";
import { LocationWeather } from "@core/models";
import { WeatherService } from "@core/services";
import {
  selectAllLocations,
  selectSelectedLocation,
  selectWeatherLoading,
  selectWeatherError,
} from "@store/weather";

@Component({
  selector: "app-weather",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./weather.html",
  styleUrl: "./weather.scss",
})
export class Weather {
  private store = inject(Store);
  private weatherService = inject(WeatherService);

  cityInput = "";

  // Convert observables to signals
  readonly locations = toSignal(this.store.select(selectAllLocations), {
    initialValue: [],
  });
  readonly selectedLocation = toSignal(
    this.store.select(selectSelectedLocation),
  );
  readonly loading = toSignal(this.store.select(selectWeatherLoading), {
    initialValue: false,
  });
  readonly error = toSignal(this.store.select(selectWeatherError));

  today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  addLocation(): void {
    const cityName = this.cityInput.trim();
    if (cityName) {
      this.store.dispatch(WeatherActions.addLocation({ cityName }));
      this.cityInput = "";
    }
  }

  selectLocation(location: LocationWeather): void {
    this.store.dispatch(WeatherActions.selectLocation({ location }));

    // Load forecast if not already loaded
    if (!location.forecast) {
      this.store.dispatch(
        WeatherActions.loadForecast({ cityName: location.location.name }),
      );
    }
  }

  refreshLocation(event: Event, cityName: string): void {
    event.stopPropagation();
    this.store.dispatch(WeatherActions.refreshLocation({ cityName }));
  }

  removeLocation(event: Event, cityName: string): void {
    event.stopPropagation();
    this.store.dispatch(WeatherActions.removeLocation({ cityName }));
  }

  clearAll(): void {
    if (confirm("Are you sure you want to remove all locations?")) {
      this.store.dispatch(WeatherActions.clearAllLocations());
    }
  }

  refreshForecast(): void {
    this.store.dispatch(WeatherActions.refreshSelectedForecast());
  }

  iconUrl(iconCode: string): string {
    return this.weatherService.getWeatherIconUrl(iconCode);
  }

  formatDate(timestamp: number): string {
    return new Date(timestamp * 1000).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  }
}
