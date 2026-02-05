import { CounterState } from "@core/models";
import { createFeatureSelector, createSelector } from "@ngrx/store";

export const selectCounterState =
  createFeatureSelector<CounterState>("counter");

export const selectAllCounters = createSelector(
  selectCounterState,
  (state: CounterState) => state.counters,
);

export const selectCounterCount = createSelector(
  selectAllCounters,
  (counters) => counters.length,
);

export const selectTotalCount = createSelector(selectAllCounters, (counters) =>
  counters.reduce((sum, counter) => sum + counter.count, 0),
);
