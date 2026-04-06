import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-packaging',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './packaging.html',
  styleUrl: './packaging.css'
})
export class Packaging {
  packagingList = [
    {
      type: 'Regular Box',
      suitableFor: 'Small Pizza',
      ecoFriendly: 'Yes'
    },
    {
      type: 'Family Pack Box',
      suitableFor: 'Large Pizza',
      ecoFriendly: 'Yes'
    },
    {
      type: 'Bottle Pack',
      suitableFor: 'Cold Drinks',
      ecoFriendly: 'No'
    },
    {
      type: 'Paper Wrap',
      suitableFor: 'Garlic Bread',
      ecoFriendly: 'Yes'
    }
  ];
}