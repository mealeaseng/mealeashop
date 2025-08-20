import { Component, inject } from '@angular/core';
import { ProductCart } from '../product-cart/product-cart';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-homapage',
  imports: [ProductCart, RouterLink, NgIf],
  templateUrl: './homapage.html',
  styleUrl: './homapage.css'
})
export class Homapage {
  product: any[] = [];
  cart: any[] = [];
  total: number = 0;
  http = inject(HttpClient);
  product_cart: any[] = [];

  addproductCart(cartproduct: any) {
    const existingProductIndex = this.cart.findIndex(
      (p) => p.id === cartproduct.id
    );

    if (existingProductIndex > -1) {
      this.cart[existingProductIndex].addcart += 1;
    } else {
      cartproduct.addcart = 1;
      this.cart.push(cartproduct);
    }

    this.total = this.cart.reduce((acc, item) => acc + item.addcart, 0);
    localStorage.setItem('cart', JSON.stringify(this.cart));
    localStorage.setItem('total', JSON.stringify(this.total));

    // Update quantity mapping for reload support
    const addcartMap = this.cart.reduce((map, item) => {
      map[item.id] = item.addcart;
      return map;
    }, {} as Record<number, number>);
    localStorage.setItem('productAddCartMap', JSON.stringify(addcartMap));
  }

  ngOnInit() {
    this.GetApi();
    const storedCart = localStorage.getItem('cart');
    const storedTotal = localStorage.getItem('total');

    this.cart = storedCart ? JSON.parse(storedCart) : [];
    this.total = storedTotal ? JSON.parse(storedTotal) : 0;
  }

  clearproduct() {
    const confirmClear = confirm("Are you sure? This will clear all items from your cart.");
    if (confirmClear) {
      // Clear cart data
      this.cart = [];
      this.total = 0;
      localStorage.removeItem('cart');
      localStorage.removeItem('total');
      localStorage.removeItem('productAddCartMap');

      // Reset qtyCart on products array
      this.product_cart = this.product_cart.map(item => ({
        ...item,
        qtyCart: 0
      }));

      alert("All products have been removed from your cart.");
    }
  }

  GetApi() {
    this.http
      .get('https://dummyjson.com/products')
      .subscribe((response: any) => {
        console.log(response);
        this.product_cart = response.products;
      });
  }
}
