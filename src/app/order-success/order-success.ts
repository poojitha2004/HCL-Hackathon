import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-order-success',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-success.html',
  styleUrl: './order-success.css'
})
export class OrderSuccess {
  constructor(private router: Router) {}

  goToOrders() {
    this.router.navigate(['/orders']);
  }

  goToProducts() {
    this.router.navigate(['/products']);
  }
}