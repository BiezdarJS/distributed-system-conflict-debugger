import { createReducer, on, createAction, props } from '@ngrx/store';
import { UserIntentEvent } from '@shared/models/event/client/scheduled-operation.model';

const initialStateForScheduledOperation: UserIntentEvent[] = [];

export const scheduledOperationsReducer = createReducer(
  initialStateForScheduledOperation,
  on(
    createAction(
      '[Scheduled Operation Event] Add Scheduled Operation Entry]',
      props<{ scheduledOperationEntry: UserIntentEvent }>(),
    ),
    (state: UserIntentEvent[], { scheduledOperationEntry }) => [...state, scheduledOperationEntry],
  ),
  // stwórz akcję do kótrej przekażesz parametry: logicalTimestamp + id eventu
  on(
    createAction(
      '[Scheduled Operation Event] Change Dispatch Offset]',
      props<{ eventId: string; logicalTimestamp: number }>(),
    ),
    (state: UserIntentEvent[], { eventId, logicalTimestamp }) => [
      ...state.map((item) =>
        item.id === eventId
          ? {
              ...item,
              logicalTimestamp: logicalTimestamp,
            }
          : item,
      ),
    ],
  ),
);
