import { Component, inject, ChangeDetectionStrategy } from "@angular/core";
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from "../../services/cart-service/cart.service";

@Component({
    selector: "app-header",
    standalone: true,
    imports: [RouterLink, RouterLinkActive],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./header.component.html",
})

export class HeaderComponent{
    private cartService = inject(CartService);

    cartItems = this.cartService.totalItems;
};