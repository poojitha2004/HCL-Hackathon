import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './brands.html',
  styleUrl: './brands.css'
})
export class Brands {
  brands = [
    {
      name: 'Pizza Hut',
      type: 'Pizza Brand',
      location: 'Hyderabad'
    },
    {
      name: 'Coca-Cola',
      type: 'Cold Drink Brand',
      location: 'India'
    },
    {
      name: 'Dominos Sides',
      type: 'Bread & Sides',
      location: 'Bangalore'
    }
  ];
}