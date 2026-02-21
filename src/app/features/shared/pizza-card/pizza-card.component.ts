import { Component, Input, inject, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Pizza } from '../../../models/pizza/pizza.model';
import { CartService } from '../../../services/cart-service/cart.service';

@Component({
  selector: 'app-pizza-card',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pizza-card.component.html'
})
export class PizzaCardComponent {
  public cartService = inject(CartService);

  @Input({ required: true }) pizza!: Pizza; 
}