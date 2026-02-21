import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pizza } from '../../models/pizza/pizza.model';

@Injectable({
  providedIn: 'root'
})

export class PizzaService {
  private http = inject(HttpClient);
  private apiUrl = 'https://my-json-server.typicode.com/zoelounge/menupizza/cards'; 

  getPizzas(): Observable<Pizza[]> {
    return this.http.get<Pizza[]>(this.apiUrl);
  }

  getPizzaById(id: number) : Observable<Pizza> {
    return this.http.get<Pizza>(`${this.apiUrl}/${id}`);
  }
}