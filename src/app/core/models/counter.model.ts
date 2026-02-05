export interface Counter {
  id: string;
  count: number;
}

export interface CounterState {
  counters: Counter[];
}

export const initialCounterState: CounterState = {
  counters: []
};
