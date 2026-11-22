import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { ClientTypeLabels } from '@shared/consts/client-type-label.const';
import { ClientTypeEnum } from '@shared/enums/client-type.enum';
import { NgClass } from '@angular/common';
import { ClientBadgePipe } from '@shared/pipes/client-badge-pipe';
import { DsIconsComponent } from '@shared/ui/ds-icons/ds-icons.component';
import { FormsModule } from '@angular/forms';
import { UserIntentEvent } from '@shared/models/event/client/scheduled-operation.model';
import { Store } from '@ngrx/store';
import { scheduledOperationsLogicalTimestampById } from '../../../../../state/selectors/scheduled-operations.selector';

@Component({
  selector: 'li[ds-scheduled-operation]',
  imports: [FormsModule, NgClass, DsIconsComponent, ClientBadgePipe],
  templateUrl: './scheduled-operation.html',
  styleUrl: './scheduled-operation.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScheduledOperation {
  readonly scheduledOperationItem = input.required<UserIntentEvent>();

  private readonly store = inject(Store);

  readonly editedLogicalTimestamp = signal(50);

  readonly clientTypeLabels = ClientTypeLabels;
  readonly clientTypeEnum = ClientTypeEnum;

  commitLogicalTimestampChange(eventId: string) {
    const previousLogicalTimestamp = this.store.selectSignal(
      scheduledOperationsLogicalTimestampById(eventId),
    );
    const logicalTimestamp = this.editedLogicalTimestamp();

    if (previousLogicalTimestamp() === logicalTimestamp) {
      return;
    }

    this.store.dispatch({
      type: '[Scheduled Operation Event] Change Dispatch Offset]',
      eventId,
      logicalTimestamp,
    });
  }
}
