import { Component, computed, inject } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { Store } from "@ngrx/store";
import { CommonModule } from "@angular/common";
import { toSignal } from "@angular/core/rxjs-interop";
import { selectCounterCount } from "@store/counter";

@Component({
  selector: "app-header",
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: "./header.html",
  styleUrl: "./header.scss",
})
export class Header {
  private store = inject(Store);

  // Using toSignal to convert observable to signal
  counterCount = toSignal(this.store.select(selectCounterCount), {
    initialValue: 0,
  });
}
