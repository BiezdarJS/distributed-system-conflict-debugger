import { Store } from '@ngrx/store';
import {
  ScheduledOperation,
  UserIntentEvent,
} from '@shared/models/event/client/scheduled-operation.model';
import { SimulationEvent } from '@shared/models/event/client/simulation-event.model';
import { UserActionInput } from '@shared/models/event/client/user-action-input.type';
import { Observable, of, delay, tap } from 'rxjs';

export function createNewTimelineEvent(payload: UserActionInput): ScheduledOperation {
  return {
    event: {
      id: crypto.randomUUID(),
      type: payload.type,
      payload: {
        value: payload.value,
      },
      source: payload.source,
      baseVersion: 1,
      logicalTimestamp: 1000,
    },
    state: {
      status: 'QUEUED',
    },
  };
}

// export function

export function createDispatched$(
  operation: UserIntentEvent,
  store: Store,
): Observable<SimulationEvent> {
  return of({
    id: crypto.randomUUID(),
    type: 'OPERATION_DISPATCHED',
    logicalTimestamp: operation.logicalTimestamp,
    source: operation.source,
    operationId: operation.id,
  } satisfies SimulationEvent).pipe(
    delay(operation.logicalTimestamp),
    tap((simulationEventDispatched) => {
      store.dispatch({
        type: '[Simulation Timeline Event] Operation Dispatched]',
        simulationEventDispatched,
      });
    }),
  );
}

export function createInFlight$(
  operation: SimulationEvent,
  store: Store,
): Observable<SimulationEvent> {
  return of({
    id: crypto.randomUUID(),
    type: 'OPERATION_IN_FLIGHT',
    logicalTimestamp: 2000,
    source: operation.source,
    operationId: operation.id,
  } satisfies SimulationEvent).pipe(
    delay(operation.logicalTimestamp),
    tap((simulationEventInFlight) => {
      store.dispatch({
        type: '[Simulation Timeline Event] Operation In Flight]',
        simulationEventInFlight,
      });
    }),
  );
}
