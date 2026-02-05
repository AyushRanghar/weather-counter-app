import { bootstrapApplication } from "@angular/platform-browser";
import { provideRouter, withComponentInputBinding } from "@angular/router";
import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { provideStore } from "@ngrx/store";
import { provideEffects } from "@ngrx/effects";
import { provideStoreDevtools } from "@ngrx/store-devtools";
import { provideAnimations } from "@angular/platform-browser/animations";

import { App } from "./app/app";
import { routes } from "./app/app.routes";
import { counterReducer } from "./app/store/counter/counter.reducer";
import { weatherReducer } from "./app/store/weather/weather.reducer";
import { WeatherEffects } from "./app/store/weather/weather.effects";
import { environment } from "./environments/environment";

bootstrapApplication(App, {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([])),
    provideAnimations(),
    provideStore({
      counter: counterReducer,
      weather: weatherReducer,
    }),
    provideEffects([WeatherEffects]),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: environment.production,
      connectInZone: true,
    }),
  ],
}).catch((err) => console.error(err));
