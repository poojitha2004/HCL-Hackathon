import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  cart: any[] = [];
  total = 0;

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cart = JSON.parse(localStorage.getItem('cart') || '[]');
    this.total = this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  clearCart() {
    localStorage.removeItem('cart');
    this.loadCart();
  }

  goToCheckout() {
    this.router.navigate(['/checkout']);
  }
}