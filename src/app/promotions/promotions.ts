import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-promotions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './promotions.html',
  styleUrl: './promotions.css'
})
export class Promotions {
  coupons = [
    {
      code: 'PIZZA50',
      discount: '50% Off on large pizzas',
      validTill: '31-Dec-2026'
    },
    {
      code: 'DRINK20',
      discount: '20% Off on cold drinks',
      validTill: '15-Jan-2027'
    }
  ];

  loyaltyPoints = 120;

  seasonalOffers = [
    'Christmas Combo Offer',
    'New Year Family Pack Discount',
    'Weekend Buy 1 Get 1 on Garlic Bread'
  ];
}