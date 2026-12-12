import { Component, inject, output } from '@angular/core';
import { ButtonShared } from '@shared/components/button-shared/button-shared';
import { SimulationFacade } from '../../../simulation/facade/simulation.facade';

@Component({
  selector: 'ds-header',
  imports: [ButtonShared],
  host: {
    class: 'header',
  },
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly simulationFacade = inject(SimulationFacade);

  public handleSimulationStart() {
    this.simulationFacade.startSimulation();
  }
}
