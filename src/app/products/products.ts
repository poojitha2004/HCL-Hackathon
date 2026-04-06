import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  products = [
    { id: 1, name: 'Burger', price: 300, description: 'Delicious burger with any choice of toppings' },
    { id: 2, name: 'Pizza', price: 199, description: 'sour dough pizzas' },
    { id: 3, name: 'Fried chicken', price: 699, description: 'Juicy fried chicken with bbq sauces' }
  ];

  addToCart(product: any) {
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');

    const found = existingCart.find((item: any) => item.productId === product.id);

    if (found) {
      found.quantity += 1;
    } else {
      existingCart.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1
      });
    }

    localStorage.setItem('cart', JSON.stringify(existingCart));
    alert(product.name + ' added to cart');
  }
}