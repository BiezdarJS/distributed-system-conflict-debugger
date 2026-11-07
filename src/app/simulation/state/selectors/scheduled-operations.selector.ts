import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UserIntentEvent } from '@shared/models/event/client/scheduled-operation.model';

export const selectScheduledOperationsEntries =
  createFeatureSelector<UserIntentEvent[]>('scheduledOperations');

export const selectScheduledOperations = createSelector(
  selectScheduledOperationsEntries,
  (entries) => entries,
);

export const selectLogicalTimestampById = (id: string) => {
  return createSelector(
    selectScheduledOperations,
    (entries) => entries.find((item) => item.id === id)?.logicalTimestamp,
  );
};
