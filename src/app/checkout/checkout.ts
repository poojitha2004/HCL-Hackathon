import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {
  cart: any[] = [];
  total = 0;

  customerName = '';
  address = '';
  phone = '';

  errorMessage = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.cart = JSON.parse(localStorage.getItem('cart') || '[]');
    this.total = this.cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    if (this.cart.length === 0) {
      this.router.navigate(['/cart']);
    }
  }

  placeOrder() {
    if (!this.customerName.trim() || !this.address.trim() || !this.phone.trim()) {
      this.errorMessage = 'Please fill all checkout details';
      return;
    }

    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');

    const newOrder = {
      id: Date.now(),
      customerName: this.customerName,
      address: this.address,
      phone: this.phone,
      items: this.cart,
      total: this.total,
      status: 'Confirmed',
      date: new Date().toLocaleString()
    };

    existingOrders.push(newOrder);

    localStorage.setItem('orders', JSON.stringify(existingOrders));
    localStorage.removeItem('cart');

    this.router.navigate(['/order-success']);
  }
}