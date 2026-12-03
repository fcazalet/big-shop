import { InjectionToken } from '@angular/core';

/**
 * Base URL of the gateway API (e.g. http://localhost:8080/api).
 * Differs between the browser (public URL) and the SSR Node server (internal URL).
 */
export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL');