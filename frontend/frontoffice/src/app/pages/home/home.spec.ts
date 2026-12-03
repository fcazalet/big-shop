import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { Home } from './home';
import { API_BASE_URL } from '../../core/api/api-base-url';
import { Product } from '../../core/models/product.model';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;
  let httpMock: HttpTestingController;

  const sampleProduct: Product = {
    id: 1,
    sku: 'SKU-1',
    title: 'Test product',
    description: 'A product for tests.',
    urlKey: 'test-product',
    imageUrl: 'http://localhost/test.jpg',
    price: 9.99,
    currency: 'EUR'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: 'http://localhost:8080/api' }
      ],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    httpMock.expectOne('http://localhost:8080/api/catalog/products?page=0&size=8');
    expect(component).toBeTruthy();
    httpMock.verify();
  });

  it('should display the latest products', async () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('http://localhost:8080/api/catalog/products?page=0&size=8');
    req.flush({ items: [sampleProduct], page: 0, size: 8, total: 1 });

    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelectorAll('.card:not(.skeleton)').length).toBe(1);
    expect(compiled.textContent).toContain('Test product');
    httpMock.verify();
  });

  it('should show an error state when the request fails', async () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('http://localhost:8080/api/catalog/products?page=0&size=8');
    req.flush('error', { status: 500, statusText: 'Server Error' });

    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('[role="alert"]')?.textContent).toContain('could not load');
    httpMock.verify();
  });
});
