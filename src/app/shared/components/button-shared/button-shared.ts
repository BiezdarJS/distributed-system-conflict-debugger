import { Component, input, output } from '@angular/core';
import { DsIconsComponent } from '@shared/ui/ds-icons/ds-icons.component';
import { TEcIconsExtra } from '@shared/ui/ds-icons/types/t-dc-icons-extra';

@Component({
  selector: 'ds-button-shared',
  imports: [DsIconsComponent],
  templateUrl: './button-shared.html',
  styleUrl: './button-shared.scss',
})
export class ButtonShared {
  readonly textContent = input.required<string>();
  readonly icon = input<TEcIconsExtra>();

  readonly activated = output<void>();

  onClick(): void {
    this.activated.emit();
  }
}
