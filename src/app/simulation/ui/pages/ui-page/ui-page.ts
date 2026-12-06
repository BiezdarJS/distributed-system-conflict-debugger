import { Component, inject } from '@angular/core';
import { ClientPanel } from '../../components/client-panel/client-panel';
import { ClientTypeEnum } from '@shared/enums/client-type.enum';
import { UserActionInput } from '@shared/models/event/client/user-action-input.type';
import { Store } from '@ngrx/store';
import { EventTimeline } from '../../components/event-timeline/event-timeline';
import { createNewDistributedSystemEvent } from '../../../domain/event/event-state.factory';
import { toSignal } from '@angular/core/rxjs-interop';
import { clientsEntries } from '../../../state/selectors/clients.selector';
import { ServerPanel } from '../../components/server-panel/server-panel';

@Component({
  selector: 'ds-ui-page',
  imports: [ClientPanel, EventTimeline, ServerPanel],
  templateUrl: './ui-page.html',
  styleUrl: './ui-page.scss',
})
export class UiPage {
  readonly ClientTypeEnum = ClientTypeEnum;

  private readonly store = inject(Store);

  private readonly clientsState = toSignal(this.store.select(clientsEntries), {
    initialValue: null,
  });

  addNewTimelineEvent(event: UserActionInput) {
    const clientsState = this.clientsState();

    if (!event || !clientsState) {
      return;
    }

    const scheduledOperationEntry = createNewDistributedSystemEvent(event, clientsState);
    this.store.dispatch({
      type: '[Scheduled Operation Event] Add Scheduled Operation Entry]',
      scheduledOperationEntry,
    });
  }
}
