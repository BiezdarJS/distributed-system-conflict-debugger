import { ClientTypeEnum } from '@shared/enums/client-type.enum';

export type SimulationEvent = {
  id: string;
  baseVersion: number;
  type: SimulationEventType;
  source?: ClientTypeEnum | 'SERVER';
  operationId?: string;
  receivedAtLogicalTimestamp?: number;
  processedAtLogicalTimestamp?: number;
  delay?: number;
};

export type SimulationEventType =
  | 'OPERATION_QUEUED'
  | 'OPERATION_DISPATCHED'
  | 'SERVER_RECEIVED'
  | 'SERVER_PROCESSING_STARTED'
  | 'SERVER_APPLIED'
  | 'SERVER_REJECTED'
  | 'CONFLICT_DETECTED'
  | 'RESOLUTION_STARTED'
  | 'RESOLUTION_STEP'
  | 'RESOLUTION_COMPLETED'
  | 'CLIENT_SYNC_STARTED'
  | 'CLIENT_SYNCED'
  | 'SIMULATION_COMPLETED';
