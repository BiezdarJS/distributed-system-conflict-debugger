import {
  ScheduledOperation,
  UserIntentEvent,
} from '@shared/models/event/client/scheduled-operation.model';
import { SimulationEvent } from '@shared/models/event/client/simulation-event.model';
import { UserActionInput } from '@shared/models/event/client/user-action-input.type';
import { Observable, of } from 'rxjs';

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

export function createDispatched$(operation: UserIntentEvent): Observable<SimulationEvent> {
  return of({
    id: crypto.randomUUID(),
    type: 'OPERATION_DISPATCHED',
    logicalTimestamp: operation.logicalTimestamp,
    source: operation.source,
    operationId: operation.id,
  } satisfies SimulationEvent);
}

export function createInFlight$(operation: UserIntentEvent): Observable<SimulationEvent> {
  return of({
    id: crypto.randomUUID(),
    type: 'OPERATION_IN_FLIGHT',
    logicalTimestamp: operation.logicalTimestamp,
    source: operation.source,
    operationId: operation.id,
  } satisfies SimulationEvent);
}

export function createServerReceived$(operation: UserIntentEvent): Observable<SimulationEvent> {
  return of({
    id: crypto.randomUUID(),
    type: 'SERVER_RECEIVED',
    logicalTimestamp: operation.logicalTimestamp,
    source: operation.source,
    operationId: operation.id,
  } satisfies SimulationEvent);
}
