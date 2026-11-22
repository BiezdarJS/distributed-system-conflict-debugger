import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { mainRoutes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { environment } from '../environments/environment';
import { simulationTimelineReducer } from './simulation/state/reducers/simulation-events.reducer';
import { scheduledOperationsReducer } from './simulation/state/reducers/scheduled-operations.reducer';
import { serverReducer } from './simulation/state/reducers/server.reducer';
import { clientsReducer } from './simulation/state/reducers/clients.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideBrowserGlobalErrorListeners(),
    provideRouter(mainRoutes),
    provideStore({
      scheduledOperations: scheduledOperationsReducer,
      simulationTimeline: simulationTimelineReducer,
      clients: clientsReducer,
      server: serverReducer,
    }),
    provideEffects([]),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: environment.production,
    }),
  ],
};
