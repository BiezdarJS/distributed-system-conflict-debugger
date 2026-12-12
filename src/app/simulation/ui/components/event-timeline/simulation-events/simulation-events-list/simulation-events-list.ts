import { afterRenderEffect, Component, ElementRef, inject, input } from '@angular/core';
import { SimulationEvent as SimulationEventComponent } from '../simulation-event/simulation-event';
import { SimulationEvent } from '@shared/models/event/client/simulation-event.model';
import { NgClass } from '@angular/common';
import { ClientTypeEnum } from '@shared/enums/client-type.enum';

@Component({
  selector: 'ol[ds-simulation-events-list]',
  imports: [SimulationEventComponent, NgClass],
  templateUrl: './simulation-events-list.html',
  styleUrl: './simulation-events-list.scss',
})
export class SimulationEventsList {
  readonly simulationEventsList = input.required<SimulationEvent[]>();

  readonly clienTypeEnum = ClientTypeEnum;

  private readonly elRef = inject(ElementRef);
  private readonly elRef = inject(ElementRef);

  constructor() {
    afterRenderEffect(() => {
      this.simulationEventsList();

      const element = this.elRef.nativeElement;

      element.scrollTop = element.scrollHeight;
    });
  }
  constructor() {
    afterRenderEffect(() => {
      this.simulationEventsList();

      const element = this.elRef.nativeElement;

      element.scrollTop = element.scrollHeight;
    });
  }
}
