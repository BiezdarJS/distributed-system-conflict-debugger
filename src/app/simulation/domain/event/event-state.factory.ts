import { ClientTypeEnum } from '@shared/enums/client-type.enum';
import { ClientsState } from '@shared/models/client/clients-state.model';
import { UserIntentEvent } from '@shared/models/event/client/scheduled-operation.model';
import { SimulationEvent } from '@shared/models/event/client/simulation-event.model';
import { UserActionInput } from '@shared/models/event/client/user-action-input.type';
import { Observable, of } from 'rxjs';

export function createNewDistributedSystemEvent(
  payload: UserActionInput,
  clientsState: ClientsState,
): UserIntentEvent {
  return {
    id: crypto.randomUUID(),
    type: payload.type,
    payload: {
      value: payload.value,
    },
    source: payload.source,
    baseVersion:
      payload.source === ClientTypeEnum.ClientA
        ? clientsState['clientA'].resource.version
        : clientsState['clientB'].resource.version,
    logicalTimestamp: 1000,
  };
}

// Domena obejmuje cykl życia symulacji

export function createDispatched$(
  scheduledOperation: UserIntentEvent,
): Observable<SimulationEvent> {
  return of({
    id: scheduledOperation.id,
    baseVersion: scheduledOperation.baseVersion,
    type: 'OPERATION_DISPATCHED',
    receivedAtLogicalTimestamp: scheduledOperation.logicalTimestamp,
    delay: 2000,
    source: scheduledOperation.source,
    operationId: crypto.randomUUID(),
  } satisfies SimulationEvent);
}

export function createServerReceived$(
  dispatchedState: SimulationEvent,
): Observable<SimulationEvent> {
  return of({
    id: dispatchedState.id,
    baseVersion: dispatchedState.baseVersion,
    type: 'SERVER_RECEIVED',
    receivedAtLogicalTimestamp:
      dispatchedState.receivedAtLogicalTimestamp! + dispatchedState.delay!,
    delay: dispatchedState.delay,
    source: dispatchedState.source,
    operationId: crypto.randomUUID(),
  } satisfies SimulationEvent);
}

export function createServerProcessingStarted$(
  serverReceivedState: SimulationEvent,
): Observable<SimulationEvent> {
  return of({
    id: serverReceivedState.id,
    baseVersion: serverReceivedState.baseVersion,
    type: 'SERVER_PROCESSING_STARTED',
    receivedAtLogicalTimestamp:
      serverReceivedState.receivedAtLogicalTimestamp! + serverReceivedState.delay!,
    delay: serverReceivedState.delay,
    source: serverReceivedState.source,
    operationId: crypto.randomUUID(),
  } satisfies SimulationEvent);
}

export function createServerApplied$(
  serverReceivedState: SimulationEvent,
): Observable<SimulationEvent> {
  return of({
    id: serverReceivedState.id,
    baseVersion: serverReceivedState.baseVersion,
    type: 'SERVER_APPLIED',
    receivedAtLogicalTimestamp:
      serverReceivedState.receivedAtLogicalTimestamp! + serverReceivedState.delay!,
    delay: serverReceivedState.delay,
    source: serverReceivedState.source,
    operationId: crypto.randomUUID(),
  } satisfies SimulationEvent);
}

export function createConflictDetected$(
  serverReceivedState: SimulationEvent,
): Observable<SimulationEvent> {
  return of({
    id: serverReceivedState.id,
    baseVersion: serverReceivedState.baseVersion,
    type: 'CONFLICT_DETECTED',
    receivedAtLogicalTimestamp:
      serverReceivedState.receivedAtLogicalTimestamp! + serverReceivedState.delay!,
    delay: serverReceivedState.delay,
    source: serverReceivedState.source,
    operationId: crypto.randomUUID(),
  } satisfies SimulationEvent);
}
