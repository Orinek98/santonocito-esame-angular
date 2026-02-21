import { Component, OnInit, inject, ChangeDetectionStrategy, signal } from '@angular/core';
import { PizzaService } from '../../../services/pizza-service/pizza.service';
import { Pizza } from '../../../models/pizza/pizza.model';
import { PizzaCardComponent } from '../../shared/pizza-card/pizza-card.component';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [PizzaCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './menu.component.html',
})
export class MenuComponent implements OnInit {
  private pizzaService = inject(PizzaService);
  
  menu = signal<Pizza[]>([]);
  isLoading = signal<boolean>(true);

  ngOnInit(): void {
    this.pizzaService.getPizzas().subscribe({
      next: (data) => {
        this.menu.set(data);
        this.isLoading.set(false); 
        //console.log('Pizze caricate:', this.menu);
      },
      error: (err) => {
        console.error('Error:', err);
        this.isLoading.set(false);
      }
    });
  }
}