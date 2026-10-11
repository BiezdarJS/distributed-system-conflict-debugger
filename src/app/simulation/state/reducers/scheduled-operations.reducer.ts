import { createReducer, on, createAction, props } from '@ngrx/store';
import { ScheduledOperation } from '@shared/models/event/client/scheduled-operation.model';

const initialStateForScheduledOperation: ScheduledOperation[] = [];

export const scheduledOperationsReducer = createReducer(
  initialStateForScheduledOperation,
  on(
    createAction(
      '[Scheduled Operation Event] Add Scheduled Operation Entry]',
      props<{ scheduledOperationEntry: ScheduledOperation }>(),
    ),
    (state: ScheduledOperation[], { scheduledOperationEntry }) => [
      ...state,
      {
        event: scheduledOperationEntry.event,
        state: scheduledOperationEntry.state,
      },
    ],
  ),
  // stwórz akcję do kótrej przekażesz parametry: logicalTimestamp + id eventu
  on(
    createAction(
      '[Scheduled Operation Event] Change Dispatch Offset]',
      props<{ eventId: string; logicalTimestamp: number }>(),
    ),
    (state: ScheduledOperation[], { eventId, logicalTimestamp }) => [
      ...state.map((item) =>
        item.event.id === eventId
          ? {
              event: {
                ...item.event,
                logicalTimestamp: logicalTimestamp,
              },
              state: item.state,
            }
          : item,
      ),
    ],
  ),
);
