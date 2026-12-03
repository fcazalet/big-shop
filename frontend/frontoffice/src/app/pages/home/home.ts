import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

  private readonly productService = inject(ProductService);

  readonly skeletons = Array.from({ length: 8 }, (_, index) => index);
  readonly products = signal<Product[] | null>(null);
  readonly failed = signal(false);

  constructor() {
    this.loadLatestProducts();
  }

  retry(): void {
    this.loadLatestProducts();
  }

  private loadLatestProducts(): void {
    this.failed.set(false);
    this.products.set(null);
    this.productService.latest().subscribe({
      next: (items) => this.products.set(items),
      error: () => this.failed.set(true)
    });
  }
}
