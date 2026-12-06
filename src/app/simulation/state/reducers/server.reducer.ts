import { createAction, createReducer, on, props } from '@ngrx/store';
import { UserIntentEvent } from '@shared/models/event/client/scheduled-operation.model';
import { SimulationEvent } from '@shared/models/event/client/simulation-event.model';
import { ServerState } from '@shared/models/server/server-state.model';
import { ResourceState } from '@shared/models/shared/resource-state.model';

const initialServerReducer: ServerState = {
  resource: {
    value: null,
    version: 1,
  },
  log: [],
};

export const serverReducer = createReducer(
  initialServerReducer,
  on(
    createAction(
      '[Server State Event] Update Resource]',
      props<{ serverReceivedState: SimulationEvent }>(),
    ),
    // zrób dla scheduledOperations zrób find a następnie ze znaleznionego przypisz przypisz 1.payload.value i 2.base version
    (state: ServerState, { serverReceivedState }) => {
      // const simulationEvent = simulationEvents?.find((item) => item.id === serverReceivedState.id);
      return {
        ...state,
        resource: {
          value: serverReceivedState?.payload.value,
          version: serverReceivedState?.baseVersion ? serverReceivedState?.baseVersion + 1 : 1,
        },
      };
    },
  ),
);
