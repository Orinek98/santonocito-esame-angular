import { Component, OnInit, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { PizzaService } from '../../../services/pizza-service/pizza.service';
import { CartService } from '../../../services/cart-service/cart.service';
import { Pizza } from '../../../models/pizza/pizza.model';

@Component({
  selector: 'app-pizza-detail',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pizza-detail.component.html'
})
export class PizzaDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private pizzaService = inject(PizzaService);
  public cartService = inject(CartService);

  pizza = signal<Pizza | null>(null);
  isLoading = signal<boolean>(true);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    
    const passedPizza = history.state.pizzaData;

    if (passedPizza) {
      this.pizza.set(passedPizza);
      this.isLoading.set(false);
      //console.log('Pizza caricata istantaneamente dalla memoria!');
      
    } else if (id) {
      //console.log('Nessun dato in memoria, recupero la pizza dal server...');
      
      this.pizzaService.getPizzaById(id).subscribe({
        next: (data) => {
          this.pizza.set(data);
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error('Pizza not found', err);
          this.isLoading.set(false);
        }
      });
    }
  }
}