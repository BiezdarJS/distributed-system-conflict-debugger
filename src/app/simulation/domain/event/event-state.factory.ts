import { UserIntentEvent } from '@shared/models/event/client/scheduled-operation.model';
import { SimulationEvent } from '@shared/models/event/client/simulation-event.model';
import { UserActionInput } from '@shared/models/event/client/user-action-input.type';
import { EMPTY, Observable, of } from 'rxjs';

export function createNewDistributedSystemEvent(payload: UserActionInput): UserIntentEvent {
  return {
    id: crypto.randomUUID(),
    type: payload.type,
    payload: {
      value: payload.value,
    },
    source: payload.source,
    baseVersion: 1,
    logicalTimestamp: 1000,
  };
}

// export function

export function createDispatched$(
  scheduledOperation: UserIntentEvent,
): Observable<SimulationEvent> {
  return of({
    id: crypto.randomUUID(),
    type: 'OPERATION_DISPATCHED',
    receivedAtLogicalTimestamp: scheduledOperation.logicalTimestamp,
    source: scheduledOperation.source,
    operationId: crypto.randomUUID(),
  } satisfies SimulationEvent);
}

export function createInFlight$(dispatchedState: SimulationEvent): Observable<SimulationEvent> {
  return of({
    id: crypto.randomUUID(),
    type: 'OPERATION_IN_FLIGHT',
    receivedAtLogicalTimestamp: dispatchedState.receivedAtLogicalTimestamp,
    delay: 2000,
    source: dispatchedState.source,
    operationId: dispatchedState.id,
  } satisfies SimulationEvent);
}

export function createServerReceived$(inFlightState: SimulationEvent): Observable<SimulationEvent> {
  return of({
    id: crypto.randomUUID(),
    type: 'SERVER_RECEIVED',
    receivedAtLogicalTimestamp: inFlightState.receivedAtLogicalTimestamp! + inFlightState.delay!,
    delay: inFlightState.delay,
    source: inFlightState.source,
    operationId: inFlightState.id,
  } satisfies SimulationEvent);
}
