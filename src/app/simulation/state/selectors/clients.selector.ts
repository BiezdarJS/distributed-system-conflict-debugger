import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ClientsState } from '@shared/models/client/clients-state.model';

export const clientsEntries = createFeatureSelector<ClientsState>('clients');

export const clientAEntries = createSelector(clientsEntries, ({ clientA }) => clientA);
export const clientBEntries = createSelector(clientsEntries, ({ clientB }) => clientB);
