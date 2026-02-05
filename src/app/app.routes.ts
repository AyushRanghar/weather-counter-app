import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "",
    redirectTo: "counter",
    pathMatch: "full",
  },
  {
    path: "counter",
    loadComponent: () =>
      import("./features/components/counter/counter").then((m) => m.Counter),
    title: "Counter App",
  },
  {
    path: "vatavaran",
    loadComponent: () =>
      import("./features/components/weather/weather").then((m) => m.Weather),
    title: "Weather App",
  },
  {
    path: "**",
    redirectTo: "counter",
  },
];
