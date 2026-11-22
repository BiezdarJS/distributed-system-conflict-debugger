import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ServerState } from '@shared/models/server/server-state.model';

export const serverEntries = createFeatureSelector<ServerState>('server');

export const serverReource = createSelector(serverEntries, ({ resource }) => resource);
