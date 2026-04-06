import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories {
  categories = [
    {
      name: 'Pizza',
      description: 'Veg and non-veg pizzas with different toppings'
    },
    {
      name: 'Cold Drinks',
      description: 'Soft drinks, juices, and beverages'
    },
    {
      name: 'Breads',
      description: 'Garlic bread, stuffed bread, and sides'
    }
  ];
}