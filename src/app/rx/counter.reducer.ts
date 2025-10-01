import { createReducer, on } from '@ngrx/store';
import { incrementCounterAction, decrementCounterAction, resetCounterAction, setCounterAction } from './counter.actions';


export const counterReducer = createReducer(0,
  on(incrementCounterAction, (state) => state + 1),
  on(decrementCounterAction, (state) => state - 1),
  on(setCounterAction, (state, { value }) => value),
  on(resetCounterAction, () => 0)
);