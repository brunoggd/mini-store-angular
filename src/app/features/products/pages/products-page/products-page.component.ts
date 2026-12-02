import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../../../core/services/product.service';
import { Product } from '../../../../core/models/product.interface';

@Component({
  selector: 'app-products-page',
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.css'
})
export class ProductsPageComponent implements OnInit {
  private readonly productService = inject(ProductService);

  readonly products = signal<Product[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly page = signal(1);
  readonly total = signal(0);

  readonly pageSize: number = 12;
  readonly totalPages = computed(() => Math.ceil(this.total() / this.pageSize));

  readonly search = signal('');

  ngOnInit(): void {
    this.loadPage(1);
  }

  loadPage(page: number): void {
    this.loading.set(true);
    this.error.set(null);

    const skip = (page - 1) * this.pageSize;

    this.productService.getProducts(this.pageSize, skip, this.search()).subscribe({
      next: (r) => {
        this.products.set(r.products);
        this.total.set(r.total);
        this.page.set(page);
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set('No pudimos cargar los productos. Reintentá.');
        this.loading.set(false);
      }
    });
  }

  buscar(termino: string): void {
    this.search.set(termino);
    this.loadPage(1);
  }
}
