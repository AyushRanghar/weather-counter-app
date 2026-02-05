import { Injectable, inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { of } from "rxjs";
import { map, catchError, switchMap, withLatestFrom } from "rxjs/operators";
import { WeatherService } from "@core/services";
import * as WeatherActions from "./weather.actions";
import { selectSelectedLocation } from "./weather.selectors";

@Injectable()
export class WeatherEffects {
  private actions$ = inject(Actions);
  private weatherService = inject(WeatherService);
  private store = inject(Store);

  private handleWeatherRequest(cityName: string, successAction: any) {
    return this.weatherService.getCurrentWeather(cityName).pipe(
      map((weather) => successAction({ weather })),
      catchError((err) =>
        of(WeatherActions.addLocationFailure({ error: err.message })),
      ),
    );
  }

  addLocation$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WeatherActions.addLocation),
      switchMap(({ cityName }) =>
        this.handleWeatherRequest(cityName, WeatherActions.addLocationSuccess),
      ),
    ),
  );

  refreshLocation$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WeatherActions.refreshLocation),
      switchMap(({ cityName }) =>
        this.handleWeatherRequest(
          cityName,
          WeatherActions.refreshLocationSuccess,
        ),
      ),
    ),
  );

  loadForecast$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WeatherActions.loadForecast),
      switchMap(({ cityName }) =>
        this.weatherService.getForecast(cityName).pipe(
          map((forecast) =>
            WeatherActions.loadForecastSuccess({ cityName, forecast }),
          ),
          catchError((error) =>
            of(
              WeatherActions.loadForecastFailure({
                error: error.message,
              }),
            ),
          ),
        ),
      ),
    ),
  );

  refreshSelectedForecast$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WeatherActions.refreshSelectedForecast),
      withLatestFrom(this.store.select(selectSelectedLocation)),
      switchMap(([_, selectedLocation]) => {
        if (selectedLocation) {
          return of(
            WeatherActions.loadForecast({
              cityName: selectedLocation.location.name,
            }),
          );
        }
        return of({ type: "NO_OP" });
      }),
    ),
  );
}
