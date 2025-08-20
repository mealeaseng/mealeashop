import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from '../footer/footer';
import { MainNavbar } from '../main-navbar/main-navbar';

@Component({
  selector: 'app-navbar',
  imports: [    RouterOutlet,
    Footer,
    MainNavbar],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

}
