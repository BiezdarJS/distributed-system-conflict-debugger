import { ResourceState } from '../shared/resource-state.model';
import { ServerLogEntry } from './server-log-entry.model';

export type ServerState = {
  resource: ResourceState<unknown>;
  // Logi eventów w Event Timeline
  log: ServerLogEntry[];
};
