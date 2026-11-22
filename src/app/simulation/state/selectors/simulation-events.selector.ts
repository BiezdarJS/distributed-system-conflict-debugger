import { createFeatureSelector, createSelector } from '@ngrx/store';
import { SimulationEvent } from '@shared/models/event/client/simulation-event.model';

export const selectSimulationEventsEntries =
  createFeatureSelector<SimulationEvent[]>('simulationTimeline');

export const simulationEvents = createSelector(selectSimulationEventsEntries, (entries) => entries);

export const simulationEventsEntriesById = createSelector(simulationEvents, (entries) =>
  entries.map((item) => item.id),
);
