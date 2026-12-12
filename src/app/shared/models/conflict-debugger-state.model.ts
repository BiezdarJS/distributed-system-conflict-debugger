import { ClientsState } from './client/clients-state.model';
import { ConflictState } from './conflict/conflict-state.model';
import { ResolutionState } from './conflict/resolution-state.model';
import { UserIntentEvent } from './event/client/scheduled-operation.model';
import { SimulationEvent } from './event/client/simulation-event.model';
import { ServerState } from './server/server-state.model';
import { ViewMode } from './ui/view-mode.model';

export type ConflictDebuggerState = {
  ui: {
    viewMode: ViewMode;
  };

  // Zdarzenia w Pending Queue w Event Timeline
  scheduledOperations: UserIntentEvent[];
  // Zdarzenia w EVENTS w Event Timeline
  simulationTimeline: SimulationEvent[];

  // stan klienta używany do porównań ze stanem serwera w celu wykrycia konfliktu
  clients: ClientsState;
  // stan serwera
  server: ServerState;

  // Global Ephemeral events that conflict (server view)
  conflict: ConflictState | null;
  // Global Ephemeral events that concern resolution (server view)
  resolution: ResolutionState | null;
};

export type SimulationStatus = 'IDLE' | 'RUNNING' | 'PAUSED' | 'CONFLICT_DETECTED' | 'RESOLVED';
