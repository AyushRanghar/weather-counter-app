import { createAction, props } from "@ngrx/store";
import { ForecastData, LocationWeather, WeatherData } from "@core/models";

// Add Location Actions
export const addLocation = createAction(
  "[Weather] Add Location",
  props<{ cityName: string }>(),
);

export const addLocationSuccess = createAction(
  "[Weather] Add Location Success",
  props<{ weather: WeatherData }>(),
);

export const addLocationFailure = createAction(
  "[Weather] Add Location Failure",
  props<{ error: string }>(),
);

// Refresh Location Actions
export const refreshLocation = createAction(
  "[Weather] Refresh Location",
  props<{ cityName: string }>(),
);

export const refreshLocationSuccess = createAction(
  "[Weather] Refresh Location Success",
  props<{ weather: WeatherData }>(),
);

// Load Forecast Actions
export const loadForecast = createAction(
  "[Weather] Load Forecast",
  props<{ cityName: string }>(),
);

export const loadForecastSuccess = createAction(
  "[Weather] Load Forecast Success",
  props<{ cityName: string; forecast: ForecastData }>(),
);

export const loadForecastFailure = createAction(
  "[Weather] Load Forecast Failure",
  props<{ error: string }>(),
);

// Select Location Action
export const selectLocation = createAction(
  "[Weather] Select Location",
  props<{ location: LocationWeather }>(),
);

// Refresh Selected Forecast
export const refreshSelectedForecast = createAction(
  "[Weather] Refresh Selected Forecast",
);

// Remove Location Actions
export const removeLocation = createAction(
  "[Weather] Remove Location",
  props<{ cityName: string }>(),
);

// Clear All Locations
export const clearAllLocations = createAction("[Weather] Clear All Locations");
