import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UserIntentEvent } from '@shared/models/event/client/scheduled-operation.model';
import { simulationEventsEntriesById } from './simulation-events.selector';

export const scheduledOperationsEntries =
  createFeatureSelector<UserIntentEvent[]>('scheduledOperations');

export const scheduledOperationsQuery = createSelector(
  scheduledOperationsEntries,
  (entries) => entries,
);

export const notDispatchedScheduledOperations = () => {
  return createSelector(
    scheduledOperationsQuery,
    simulationEventsEntriesById,
    (scheduledOperations, simulationEvents) =>
      scheduledOperations.filter((item) => !simulationEvents.includes(item.id)),
  );
};

export const scheduledOperationsLogicalTimestampById = (id: string) => {
  return createSelector(
    scheduledOperationsQuery,
    (entries) => entries.find((item) => item.id === id)?.logicalTimestamp,
  );
};
