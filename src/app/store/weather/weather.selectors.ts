import { createFeatureSelector, createSelector } from '@ngrx/store';
import { WeatherState } from '../../core/models/weather.model';

export const selectWeatherState = createFeatureSelector<WeatherState>('weather');

export const selectAllLocations = createSelector(
  selectWeatherState,
  (state: WeatherState) => state.locations
);

export const selectSelectedLocation = createSelector(
  selectWeatherState,
  (state: WeatherState) => state.selectedLocation
);

export const selectWeatherLoading = createSelector(
  selectWeatherState,
  (state: WeatherState) => state.loading
);

export const selectWeatherError = createSelector(
  selectWeatherState,
  (state: WeatherState) => state.error
);

export const selectLocationCount = createSelector(
  selectAllLocations,
  (locations) => locations.length
);
