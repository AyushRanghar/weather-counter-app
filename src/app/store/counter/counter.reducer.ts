import { createReducer, on } from "@ngrx/store";
import * as CounterActions from "./counter.actions";
import { CounterState, initialCounterState } from "@core/models";

export const counterReducer = createReducer(
  initialCounterState,

  on(
    CounterActions.addCounter,
    (state): CounterState => ({
      ...state,
      counters: [
        ...state.counters,
        {
          id: crypto.randomUUID(),
          count: 0,
        },
      ],
    }),
  ),

  on(
    CounterActions.incrementCounter,
    (state, { id }): CounterState => ({
      ...state,
      counters: state.counters.map((counter) =>
        counter.id === id ? { ...counter, count: counter.count + 1 } : counter,
      ),
    }),
  ),

  on(
    CounterActions.decrementCounter,
    (state, { id }): CounterState => ({
      ...state,
      counters: state.counters.map((counter) =>
        counter.id === id ? { ...counter, count: counter.count - 1 } : counter,
      ),
    }),
  ),

  on(
    CounterActions.deleteCounter,
    (state, { id }): CounterState => ({
      ...state,
      counters: state.counters.filter((counter) => counter.id !== id),
    }),
  ),

  on(CounterActions.resetCounters, (): CounterState => initialCounterState),
);
