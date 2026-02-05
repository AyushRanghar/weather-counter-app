import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { Header } from "./shared";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterOutlet, Header],
  template: `
    <div class="app-container">
      <app-header />
      <main class="main-content">
        <router-outlet />
      </main>
    </div>
  `,
  styleUrl: "./app.scss",
})
export class App {}
