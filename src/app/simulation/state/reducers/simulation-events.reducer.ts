import { createAction, createReducer, on, props } from '@ngrx/store';
import { SimulationEvent } from '@shared/models/event/client/simulation-event.model';

const initialStateForSimulationTimeline: SimulationEvent[] = [];

export const simulationTimelineReducer = createReducer(
  initialStateForSimulationTimeline,
  on(
    createAction(
      '[Simulation Timeline Event] Event Recorded]',
      props<{ simulationEventRecorded: SimulationEvent }>(),
    ),
    (state: SimulationEvent[], { simulationEventRecorded }) => [...state, simulationEventRecorded],
  ),
);
