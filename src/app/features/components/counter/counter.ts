import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Store } from "@ngrx/store";
import { toSignal } from "@angular/core/rxjs-interop";
import * as CounterActions from "@store/counter/counter.actions";
import { selectAllCounters, selectCounterCount } from "@store/counter";

@Component({
  selector: "app-counter",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./counter.html",
  styleUrl: "./counter.scss",
})
export class Counter {
  private store = inject(Store);

  // Using toSignal to convert observables to signals
  readonly counters = toSignal(this.store.select(selectAllCounters), {
    initialValue: [],
  });
  readonly counterCount = toSignal(this.store.select(selectCounterCount), {
    initialValue: 0,
  });

  addCounter() {
    this.store.dispatch(CounterActions.addCounter());
  }

  deleteCounter(id: string) {
    this.store.dispatch(CounterActions.deleteCounter({ id }));
  }

  increment(id: string) {
    this.store.dispatch(CounterActions.incrementCounter({ id }));
  }

  decrement(id: string) {
    this.store.dispatch(CounterActions.decrementCounter({ id }));
  }

  resetCounters() {
    if (confirm("Are you sure you want to reset all counters?"))
      this.store.dispatch(CounterActions.resetCounters());
  }
}
