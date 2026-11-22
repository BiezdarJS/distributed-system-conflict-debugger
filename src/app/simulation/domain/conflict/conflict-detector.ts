import { Store } from '@ngrx/store';
import { SimulationEvent } from '@shared/models/event/client/simulation-event.model';
import { ResourceState } from '@shared/models/shared/resource-state.model';
import { map, Observable, timer } from 'rxjs';
import { scheduledOperationsQuery } from '../../state/selectors/scheduled-operations.selector';

export function detectConflict$(
  serverResourceState: ResourceState<unknown>,
  eventToVerify: SimulationEvent,
): Observable<boolean> {
  return timer(1000).pipe(
    map(() => {
      if (!serverResourceState.value) {
        return false;
      }

      return serverResourceState.version !== eventToVerify.baseVersion;
    }),
  );
}

export function handleNoConflict(store: Store, serverReceivedState: SimulationEvent): void {
  const scheduledOperationsSignal = store.selectSignal(scheduledOperationsQuery);
  const scheduledOperations = scheduledOperationsSignal();

  store.dispatch({
    type: '[Server State Event] Update Resource]',
    scheduledOperations,
    serverReceivedState,
  });
}
