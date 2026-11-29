import { inject, Injectable } from '@angular/core';

import { SimulationEvent } from '@shared/models/event/client/simulation-event.model';
import { Observable, from, mergeMap, timer, of, concat, delay, concatMap, defer } from 'rxjs';
import {
  createConflictDetected$,
  createDispatched$,
  createServerApplied$,
  createServerProcessingStarted$,
  createServerReceived$,
} from '../domain/event/event-state.factory';
import { UserIntentEvent } from '@shared/models/event/client/scheduled-operation.model';
import { Store } from '@ngrx/store';
import { detectConflict$, handleNoConflict } from '../domain/conflict/conflict-detector';
import { toSignal } from '@angular/core/rxjs-interop';
import { serverReource } from '../state/selectors/server.selector';

@Injectable({
  providedIn: 'root',
})
export class Engine {
  private readonly store = inject(Store);

  private readonly serverReourceState = toSignal(this.store.select(serverReource), {
    initialValue: {
      value: null,
      version: 1,
    },
  });

  public executeTasksInOrder(
    scheduledOperationsToExecute: UserIntentEvent[],
  ): Observable<SimulationEvent> {
    return from(scheduledOperationsToExecute).pipe(
      mergeMap((scheduledOperation) =>
        // timer jako symulacja różnego punktu startowego
        timer(scheduledOperation.logicalTimestamp).pipe(
          concatMap(() =>
            createDispatched$(scheduledOperation).pipe(
              concatMap((dispatchedState) =>
                concat(
                  of(dispatchedState),
                  dispatchedState.delay !== undefined
                    ? createServerReceived$(dispatchedState).pipe(
                        // Opóźniejenie symulujące proces przesyłania pomiędzy klientem a serwerem
                        delay(dispatchedState.delay!),
                        concatMap((serverReceivedState) =>
                          // Jak zapisać stan na serwerze w sytuacji jak nie będzie konfliktu?
                          // dispatch event -> '[Server State Event] Update Resource]',
                          // ale gdzie dodać ten dispatch...?
                          concat(
                            of(serverReceivedState),
                            createServerProcessingStarted$(serverReceivedState).pipe(
                              // Skoro of(runConflictDetector(...)) emituje wynik detekcji,
                              // to gdzie w tym strumieniu emitujesz SERVER_PROCESSING_STARTED?
                              concatMap((serverReceivedState) =>
                                concat(
                                  of(serverReceivedState),
                                  // Sprawdzenie czy jest konflikt?
                                  detectConflict$(
                                    this.serverReourceState(),
                                    serverReceivedState,
                                  ).pipe(
                                    // obsługa wyniku sprawdzenia konfliktu
                                    concatMap((hasConflict): Observable<SimulationEvent> => {
                                      if (!hasConflict) {
                                        // 1. Nie ma konfliktu
                                        return defer(() => {
                                          handleNoConflict(this.store, serverReceivedState);
                                          return createServerApplied$(serverReceivedState);
                                        });
                                      }
                                      // 2. Jest konflikt
                                      return createConflictDetected$(serverReceivedState);
                                    }),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      )
                    : createServerReceived$(dispatchedState).pipe(
                        concatMap((serverReceivedState) => concat(of(serverReceivedState))),
                      ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }

  // public executeTasksInOrder(operationsToExecute: UserIntentEvent[]): Observable<SimulationEvent> {
  //   return from(operationsToExecute).pipe(
  //     mergeMap((operation) =>
  //       timer(operation.logicalTimestamp).pipe(
  //         mergeMap(() => concat(createDispatched$(operation), createInFlight$(operation))),
  //       ),
  //     ),
  //   );
  // }
}

// czyli najpierw daję 1wszy delay

// export type SimulationEventType =
//   | 'OPERATION_DISPATCHED'
//   | 'OPERATION_IN_FLIGHT'
//   | 'SERVER_RECEIVED'
//   | 'SERVER_APPLIED'
//   | 'SERVER_REJECTED'
//   | 'CONFLICT_DETECTED'
//   | 'RESOLUTION_STARTED'
//   | 'RESOLUTION_STEP'
//   | 'RESOLUTION_COMPLETED'
//   | 'CLIENT_SYNC_STARTED'
//   | 'CLIENT_SYNCED'
//   | 'SIMULATION_COMPLETED';

// czyli zakładamy że ta metoda dostanie tablicę
// wizja końca jest taka że ten strumień powinien
// wyswietlić komunikaty w UI zgodnie z kolejnością wykonywania,
// Przykład:

// T+0
// A zostaje wysłane

// T+200
// A dociera do serwera

// T+300
// B zostaje wysłane

// T+~250
// serwer przetwarza A

// T+2400
// B dociera do serwera

// T+2450
// serwer przetwarza B
// → wykrywa konflikt
