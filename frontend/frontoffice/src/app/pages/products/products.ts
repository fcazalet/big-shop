import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class Products {

  private productService = inject(ProductService);

  readonly products = signal<Product[]>([]);
  readonly failed = signal(false);

  constructor() {
    this.productService.getProducts().subscribe({
      next: (page) => this.products.set(page.items),
      error: () => this.failed.set(true)
    });
  }
}
