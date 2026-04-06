import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Products } from './products/products';
import { Cart } from './cart/cart';
import { Orders } from './orders/orders';
import { Checkout } from './checkout/checkout';
import { OrderSuccess } from './order-success/order-success';
import { Categories } from './categories/categories';
import { Brands } from './brands/brands';
import { Packaging } from './packaging/packaging';
import { Promotions } from './promotions/promotions';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'products', component: Products },
  { path: 'cart', component: Cart },
  { path: 'checkout', component: Checkout },
  { path: 'orders', component: Orders },
  { path: 'order-success', component: OrderSuccess },
  { path: 'categories', component: Categories },
  { path: 'brands', component: Brands },
  { path: 'packaging', component: Packaging },
  { path: 'promotions', component: Promotions },
  { path: '**', redirectTo: 'login' }
];