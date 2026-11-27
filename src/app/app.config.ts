import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import {CookieService} from 'ngx-cookie-service';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { headerInterceptor } from './core/interceptors/header-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withFetch(),withInterceptors([headerInterceptor])),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes,
      withViewTransitions()
    ,withInMemoryScrolling({scrollPositionRestoration:'top'}),
  ),
     provideClientHydration(withEventReplay()),
     importProvidersFrom(CookieService)
  ]
};
