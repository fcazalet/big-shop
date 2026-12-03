import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-details',
  standalone: true,
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss'
})
export class ProductDetails {

  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  readonly product = signal<Product | null>(null);
  readonly failed = signal(false);

  constructor() {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';

    this.productService.getProductByUrlKey(slug).subscribe({
      next: (product) => this.product.set(product),
      error: () => this.failed.set(true)
    });
  }
}
