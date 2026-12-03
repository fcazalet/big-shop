import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { API_BASE_URL } from '../api/api-base-url';

/** Adds the API version header to calls to our own API only. */
export const apiVersionInterceptor: HttpInterceptorFn = (req, next) => {
    const baseUrl = inject(API_BASE_URL);
    return req.url.startsWith(baseUrl)
        ? next(req.clone({ setHeaders: { 'API-Version': '1' } }))
        : next(req);
};