import { ResourceState } from '../shared/resource-state.model';

export type ClientState = {
  resource: ResourceState<unknown>;
};

export type ClientsState = {
  clientA: ClientState;
  clientB: ClientState;
};
