import { createReducer, on, createAction, props } from '@ngrx/store';
import { ClientsState } from '@shared/models/client/clients-state.model';
import { ResourceState } from '@shared/models/shared/resource-state.model';

export const initialClientsState: ClientsState = {
  clientA: {
    resource: {
      value: null,
      version: 1,
    },
  },
  clientB: {
    resource: {
      value: null,
      version: 1,
    },
  },
};

export const clientsReducer = createReducer(
  initialClientsState,
  on(
    createAction(
      '[Client State Event] Update Resource]',
      props<{ client: keyof ClientsState; resource: ResourceState<unknown> }>(),
    ),
    (state: ClientsState, { client, resource }) => {
      return {
        ...state,
        [client]: {
          ...state[client],
          resource,
        },
      };
    },
  ),
);
