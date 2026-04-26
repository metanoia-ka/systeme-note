import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Product } from '../../model/product.model';
import { HoverCardDirective } from '../../directive/hover-card.directive';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, HoverCardDirective],
  template: `
    <div class="card" *ngIf="product" appHoverCard>
      <h3>{{ product.name }}</h3>
      <p>Prix : {{ product.price }}$</p>
      <p>En stock: {{ product.isAvailable ? 'Oui' : 'Non' }}</p>
    </div>
  `,
  styles: [`
    .card {
      background: #fff;
      border: 1px solid #e0e0e0;
      margin: 8px;
      border-radius: 12px;
      box-shadow: 0 4px 8px rgba(0,0,0,0.05);
      padding: 1rem;
      width: 240px;
      text-align: center;
      transition: transform 0.2s ease;
  }

  h3 {
    margin: 0 0 0.5rem;
    font-size: 1.2rem;
    color: #333;
  }

  p {
    font-size: 1rem;
    color: #555;
  }
  `]
})
export class ProductCardComponent {
  @Input() product!: Product;
}
