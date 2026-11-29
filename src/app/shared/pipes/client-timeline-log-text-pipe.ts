import { Pipe, PipeTransform } from '@angular/core';
import { ClientTypeLabels } from '@shared/consts/client-type-label.const';
import { SimulationEvent } from '@shared/models/event/client/simulation-event.model';

const dataModelTypeMap = {
  ['TEXT']: 'tekst',
  ['COUNTER']: 'Licznik',
  ['ENUM']: 'Enum',
  ['LIST']: 'Listę',
};

@Pipe({
  name: 'clientTimelineLogText',
})
export class ClientTimelineLogTextPipe implements PipeTransform {
  transform(simulationEvent: SimulationEvent): string {
    if (simulationEvent.source === 'SERVER' || simulationEvent.source === undefined) {
      return 'Status niezdefiniowany';
    }

    switch (simulationEvent.eventType) {
      case 'OPERATION_DISPATCHED':
        return `${ClientTypeLabels[simulationEvent.source]} zmienił ${dataModelTypeMap[simulationEvent.dataModelType]} na ${simulationEvent.payload.value}`;
      case 'SERVER_RECEIVED':
        return `Serwer otrzymał update od ${ClientTypeLabels[simulationEvent.source]})`;
      case 'SERVER_PROCESSING_STARTED':
        return `Serwer rozpoczął ewaluację danych od ${ClientTypeLabels[simulationEvent.source]})`;
      case 'SERVER_APPLIED':
        return `Serwer zastosował zmianę (v${simulationEvent.baseVersion + 1})`;
    }
    return '';
  }
}
