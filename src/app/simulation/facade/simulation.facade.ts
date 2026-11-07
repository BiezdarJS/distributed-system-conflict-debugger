import { inject, Injectable, Signal } from '@angular/core';
import { Engine } from '../engine/engine';

import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { selectScheduledOperations } from '../state/selectors/scheduled-operations.selector';
import { UserIntentEvent } from '@shared/models/event/client/scheduled-operation.model';

@Injectable({
  providedIn: 'root',
})
export class SimulationFacade {
  private readonly engine = inject(Engine);
  private readonly store = inject(Store);

  private readonly scheduledOperations: Signal<UserIntentEvent[]> = toSignal(
    this.store.select(selectScheduledOperations),
    {
      initialValue: [],
    },
  );

  public startSimulation(): void {
    const scheduledOperations = this.scheduledOperations();

    if (!scheduledOperations) {
      return;
    }

    // this.engine.executeTasksInOrder(scheduledOperations).subscribe();
    this.engine.executeTasksInOrder(scheduledOperations).subscribe((simulationEventRecorded) => {
      this.store.dispatch({
        type: '[Simulation Timeline Event] Event Recorded]',
        simulationEventRecorded,
      });
    });
  }
}
