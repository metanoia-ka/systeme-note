import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../../model/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <form (ngSubmit)="submit()">
      <input [(ngModel)]="product.name" name="name" placeholder="Nom du produit" required />
      <input [(ngModel)]="product.price" name="price" placeholder="Prix" type="number" required />
      <input type="radio" [(ngModel)]="product.isAvailable" name="isAvailable" >
      <button type="submit">Ajouter</button>
    </form>
  `,
  styles: ``
})
export class ProductFormComponent {

  product!: Product;

  @Output() add = new EventEmitter<Product>();

  submit() {
    if (this.product.name && this.product.price > 0) {
      this.add.emit(this.product);
      this.product.name = ''
      this.product.price = 0;
      this.product.isAvailable = true;
    }
  }
}
