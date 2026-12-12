import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'ds-simulation-controls',
  imports: [FormsModule],
  host: {
    class: 'border border-blue-300/20 rounded-lg bg-slate-950/50 p-4 text-white shadow-md',
  },
  templateUrl: './simulation-controls.html',
  styleUrl: './simulation-controls.scss',
})
export class SimulationControls {
  readonly maxLatency = 3000;

  latencyA = 200;
  latencyB = 2100;

  userBOffline = false;
  packetDropEnabled = false;
}
