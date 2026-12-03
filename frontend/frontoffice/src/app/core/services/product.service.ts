import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { API_BASE_URL } from '../api/api-base-url';
import { Page } from '../models/page.model';
import { Product } from '../models/product.model';

@Injectable({
    providedIn: 'root'
})
export class ProductService {

    private readonly http = inject(HttpClient);
    private readonly baseUrl = inject(API_BASE_URL);

    /** Most recently added products, shown on the home page. */
    latest(limit = 8): Observable<Product[]> {
        const params = new HttpParams().set('page', '0').set('size', limit);
        return this.http
            .get<Page<Product>>(`${this.baseUrl}/catalog/products`, { params })
            .pipe(map((page) => page.items));
    }

    /** Paginated product list with optional keyword and category filters. */
    getProducts(page = 0, size = 12, q?: string, category?: string): Observable<Page<Product>> {
        let params = new HttpParams().set('page', page).set('size', size);
        if (q) {
            params = params.set('q', q);
        }
        if (category) {
            params = params.set('category', category);
        }
        return this.http.get<Page<Product>>(`${this.baseUrl}/catalog/products`, { params });
    }

    /** Get a product by its URL key (slug). */
    getProductByUrlKey(urlKey: string): Observable<Product> {
        return this.http.get<Product>(`${this.baseUrl}/catalog/products/slug/${encodeURIComponent(urlKey)}`);
    }
}
