import { Component, ElementRef, HostBinding, inject, input } from '@angular/core';
import { SimulationEvent as SimulationEventComponent } from '../simulation-event/simulation-event';
import { SimulationEvent } from '@shared/models/event/client/simulation-event.model';
import { NgClass } from '@angular/common';
import { ClientTypeEnum } from '@shared/enums/client-type.enum';

@Component({
  selector: 'ol[ds-simulation-events-list]',
  host: {
    class: 'log-timeline',
  },
  imports: [SimulationEventComponent, NgClass],
  templateUrl: './simulation-events-list.html',
  styleUrl: './simulation-events-list.scss',
})
export class SimulationEventsList {
  readonly simulationEventsList = input.required<SimulationEvent[]>();

  readonly clienTypeEnum = ClientTypeEnum;

  private elRef = inject(ElementRef);

  // ngOnInit(): void {
  //   this.elRef.nativeElement.classList.add('tukoruzi');
  // }
}
