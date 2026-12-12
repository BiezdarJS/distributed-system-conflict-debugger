import { Component } from '@angular/core';

@Component({
  selector: 'ds-server-panel',
  host: {
    class: 'server-box border border-blue-300/20 rounded-lg shadow-md text-white',
  },
  imports: [],
  templateUrl: './server-panel.html',
  styleUrl: './server-panel.scss',
})
export class ServerPanel {}
