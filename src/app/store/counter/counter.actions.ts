import { createAction, props } from '@ngrx/store';

export const addCounter = createAction('[Counter] Add Counter');

export const incrementCounter = createAction(
  '[Counter] Increment Counter',
  props<{ id: string }>()
);

export const decrementCounter = createAction(
  '[Counter] Decrement Counter',
  props<{ id: string }>()
);

export const deleteCounter = createAction(
  '[Counter] Delete Counter',
  props<{ id: string }>()
);

export const resetCounters = createAction('[Counter] Reset Counters');
