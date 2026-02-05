import { createReducer, on } from "@ngrx/store";
import {
  WeatherState,
  initialWeatherState,
  LocationWeather,
} from "../../core/models/weather.model";
import * as WeatherActions from "./weather.actions";

const MAX_LOCATIONS = 8;

const match = (loc: LocationWeather, match: string) =>
  loc.location.name.toLowerCase() === match.toLowerCase();

export const weatherReducer = createReducer(
  initialWeatherState,

  // Add Location
  on(
    WeatherActions.addLocation,
    (state): WeatherState => ({
      ...state,
      loading: true,
      error: null,
    }),
  ),

  on(WeatherActions.addLocationSuccess, (state, { weather }): WeatherState => {
    const existingIndex = state.locations.findIndex((loc) =>
      match(loc, weather.name),
    );

    let newLocations: LocationWeather[];

    if (existingIndex !== -1) {
      // Update existing location
      newLocations = [...state.locations];
      newLocations[existingIndex] = {
        ...newLocations[existingIndex],
        location: weather,
        lastUpdated: Date.now(),
      };
    } else {
      // Add new location
      const newLocation: LocationWeather = {
        location: weather,
        lastUpdated: Date.now(),
      };

      newLocations = [newLocation, ...state.locations];

      // Keep only MAX_LOCATIONS
      if (newLocations.length > MAX_LOCATIONS) {
        newLocations = newLocations.slice(0, MAX_LOCATIONS);
      }
    }

    return {
      ...state,
      locations: newLocations,
      loading: false,
      error: null,
    };
  }),

  on(
    WeatherActions.addLocationFailure,
    (state, { error }): WeatherState => ({
      ...state,
      loading: false,
      error,
    }),
  ),

  // Refresh Location
  on(
    WeatherActions.refreshLocation,
    (state): WeatherState => ({
      ...state,
      loading: true,
    }),
  ),

  on(
    WeatherActions.refreshLocationSuccess,
    (state, { weather }): WeatherState => ({
      ...state,
      locations: state.locations.map((loc) =>
        match(loc, weather.name)
          ? { ...loc, location: weather, lastUpdated: Date.now() }
          : loc,
      ),
      loading: false,
    }),
  ),

  // Load Forecast
  on(
    WeatherActions.loadForecast,
    (state): WeatherState => ({
      ...state,
      loading: true,
      error: null,
    }),
  ),

  on(
    WeatherActions.loadForecastSuccess,
    (state, { cityName, forecast }): WeatherState => {
      const updatedLocations = state.locations.map((loc) =>
        match(loc, cityName) ? { ...loc, forecast } : loc,
      );

      const selectedLocation =
        state.selectedLocation?.location.name.toLowerCase() ===
        cityName.toLowerCase()
          ? { ...state.selectedLocation, forecast }
          : state.selectedLocation;

      return {
        ...state,
        locations: updatedLocations,
        selectedLocation,
        loading: false,
      };
    },
  ),

  on(
    WeatherActions.loadForecastFailure,
    (state, { error }): WeatherState => ({
      ...state,
      loading: false,
      error,
    }),
  ),

  // Select Location
  on(
    WeatherActions.selectLocation,
    (state, { location }): WeatherState => ({
      ...state,
      selectedLocation: location,
    }),
  ),

  // Remove Location
  on(WeatherActions.removeLocation, (state, { cityName }): WeatherState => {
    const newLocations = state.locations.filter(
      (loc) => loc.location.name.toLowerCase() !== cityName.toLowerCase(),
    );

    const newSelectedLocation =
      state.selectedLocation?.location.name.toLowerCase() ===
      cityName.toLowerCase()
        ? null
        : state.selectedLocation;

    return {
      ...state,
      locations: newLocations,
      selectedLocation: newSelectedLocation,
    };
  }),

  // Clear All Locations
  on(
    WeatherActions.clearAllLocations,
    (state): WeatherState => ({
      ...state,
      locations: [],
      selectedLocation: null,
    }),
  ),
);
