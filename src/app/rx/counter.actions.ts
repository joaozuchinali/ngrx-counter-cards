import { createAction, props } from '@ngrx/store';

export const incrementCounterAction = createAction('[Deriver Component] Increment');
export const decrementCounterAction = createAction('[Deriver Component] Decrement');
export const setCounterAction       = createAction('[Deriver Component] Set', props<{ value: number }>());
export const resetCounterAction     = createAction('[Deriver Component] Reset');