import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ProductCardComponent } from "../product-card/product-card.component";
import { Product } from '../../model/product.model';
import { ProductFormComponent } from "../product-form/product-form.component";

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  template: `
    <h2>🛒 Boutique</h2>
    <app-product-card *ngFor="let p of products" [product]="p" />
  `,
  styles: [`
    .product-list {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  h2 {
    text-align: center;
    margin-bottom: 1.5rem;
    color: #2c3e50;
  }
    
    `]
})
export class ProductListComponent {
  @Input() products: Product[] = [
    { name: 'Ordinateur', price: 10299.45, isAvailable: true },
    { name: 'Chaise', price: 299.45, isAvailable: false },
    { name: 'Clavier', price: 99.05, isAvailable: true },
    { name: 'Souris', price: 9.19, isAvailable: true },
    { name: 'Imprimante', price: 1099.29, isAvailable: true },
  ]

  //addProduct(product: Product) {
  //  this.products.push(product);
  //}
}
