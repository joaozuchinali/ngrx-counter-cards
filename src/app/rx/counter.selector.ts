import { createSelector } from '@ngrx/store';

interface AppState {
    count: number;
}

export const selectCount = createSelector(
    (state: AppState) => state.count,
    (count: number) => count
);