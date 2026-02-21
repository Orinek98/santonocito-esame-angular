import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { CartService } from '../../../services/cart-service/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cart.component.html'
})
export class CartComponent {
  public cartService = inject(CartService);
  private router = inject(Router);

  showModal: boolean = false; 

  checkout() {
    this.showModal = true;
    this.cartService.clearCart();
  }

  closeModal() {
    this.showModal = false;
    this.router.navigate(['/menu']);
  }
}