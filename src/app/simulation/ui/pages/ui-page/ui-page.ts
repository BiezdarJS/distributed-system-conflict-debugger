import { Component, inject, signal } from '@angular/core';
import { ClientPanel } from '../../components/client-panel/client-panel';
import { ClientTypeEnum } from '@shared/enums/client-type.enum';
import { UserActionInput } from '@shared/models/event/client/user-action-input.type';
import { Store } from '@ngrx/store';
import { EventTimeline } from '../../components/event-timeline/event-timeline';
import { createNewDistributedSystemEvent } from '../../../domain/event/event-state.factory';

@Component({
  selector: 'ds-ui-page',
  imports: [ClientPanel, EventTimeline],
  templateUrl: './ui-page.html',
  styleUrl: './ui-page.scss',
})
export class UiPage {
  readonly ClientTypeEnum = ClientTypeEnum;

  private readonly store = inject(Store);

  addNewTimelineEvent(event: UserActionInput) {
    if (!event) {
      return;
    }

    const scheduledOperationEntry = createNewDistributedSystemEvent(event);
    this.store.dispatch({
      type: '[Scheduled Operation Event] Add Scheduled Operation Entry]',
      scheduledOperationEntry,
    });
  }
}
