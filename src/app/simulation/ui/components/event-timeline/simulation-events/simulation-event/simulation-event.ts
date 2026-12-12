import { Component, computed, input } from '@angular/core';
import { ClientTypeEnum } from '@shared/enums/client-type.enum';
import { SimulationEvent as SimulationEventType } from '@shared/models/event/client/simulation-event.model';
import { ClientTimelineLogTextPipe } from '@shared/pipes/client-timeline-log-text-pipe';

@Component({
  selector: 'li[ds-simulation-event]',
  host: {
    class: 'log-timeline__item',
  },
  imports: [ClientTimelineLogTextPipe],
  templateUrl: './simulation-event.html',
  styleUrl: './simulation-event.scss',
})
export class SimulationEvent {
  readonly simulationEventItem = input.required<SimulationEventType>();

  readonly clienTypeEnum = ClientTypeEnum;

  readonly clientType = computed(() =>
    this.simulationEventItem().source == this.clienTypeEnum.ClientA ? 'A' : 'B',
  );
}
