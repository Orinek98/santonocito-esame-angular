import { Injectable, signal, computed, effect } from '@angular/core';
import { Pizza } from '../../models/pizza/pizza.model';

export interface CartItem {
  pizza: Pizza;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})

export class CartService {
  cartItems = signal<CartItem[]>(this.loadCart());

  constructor() {
    effect(() => {
      sessionStorage.setItem('pizza_cart', JSON.stringify(this.cartItems()));
    });
  }

  private loadCart(): CartItem[] {
    const saved = sessionStorage.getItem('pizza_cart');
    return saved ? JSON.parse(saved) : [];
  }

  totalItems = computed(() => {
    return this.cartItems().reduce((totale, item) => totale + item.quantity, 0);
  });

  totalPrice = computed(() => {
    return this.cartItems().reduce((totale, item) => totale + (item.pizza.price * item.quantity), 0);
  });

  getItemQuantity(pizzaId: number): number {
    const item = this.cartItems().find(i => i.pizza.id === pizzaId);
    return item ? item.quantity : 0;
  }

  addToCart(pizza: Pizza) {
    this.cartItems.update(items => {
      const existingItem = items.find(item => item.pizza.id === pizza.id);
      if (existingItem) {
        return items.map(item => 
          item.pizza.id === pizza.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...items, { pizza, quantity: 1 }];
    });
  }

  decreaseQuantity(pizzaId: number) {
    this.cartItems.update(items => {
      const item = items.find(i => i.pizza.id === pizzaId);
      if (item && item.quantity > 1) {
        return items.map(i => i.pizza.id === pizzaId ? { ...i, quantity: i.quantity - 1 } : i);
      } else {
        return items.filter(i => i.pizza.id !== pizzaId);
      }
    });
  }

  removeItem(pizzaId: number) {
    this.cartItems.update(items => items.filter(i => i.pizza.id !== pizzaId));
  }

  clearCart() {
    this.cartItems.set([]);
  }
}