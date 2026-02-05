# Weather Counter App - Angular 19 Application

A production-ready Angular application featuring two independent apps: **Counter App** and **Weather App**, built with the latest Angular 19 features, standalone components, Signals API, and NgRx state management.

### Project Structure
```
src/
├── app/
│   ├── core/                      # Core module (singleton services, models)
│   │   ├── models/               # Data models and interfaces
│   │   │   ├── counter.model.ts
│   │   │   └── weather.model.ts
│   │   └── services/             # Application services
│   │       └── weather.service.ts
│   ├── features/                  # Feature modules
│   │   ├── counter/              # Counter feature
│   │   │   └── counter.component.ts
│   │   └── weather/              # Weather feature
│   │       └── weather.component.ts
│   ├── shared/                    # Shared components, directives, pipes
│   │   └── components/
│   │       └── header/
│   │           └── header.component.ts
│   ├── store/                     # NgRx state management
│   │   ├── counter/              # Counter state
│   │   │   ├── counter.actions.ts
│   │   │   ├── counter.reducer.ts
│   │   │   └── counter.selectors.ts
│   │   └── weather/              # Weather state
│   │       ├── weather.actions.ts
│   │       ├── weather.reducer.ts
│   │       ├── weather.selectors.ts
│   │       └── weather.effects.ts
│   ├── app.component.ts          # Root component
│   └── app.routes.ts             # Application routes
├── environments/                  # Environment configurations
└── main.ts                       # Application bootstrap
```
