import { Routes } from '@angular/router';
import { Navbar } from '../components/navbar/navbar';
import { Homapage } from '../components/homapage/homapage';
import { About } from '../components/about/about';
import { Service } from '../components/service/service';
import { Pricing } from '../components/pricing/pricing';
import { Contact } from '../components/contact/contact';
import { Total } from '../components/total/total';
import { Error } from '../components/error/error';

export const routes: Routes = [
      {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: '',
    component: Navbar,
    children: [
      {
        path: 'home',
        component: Homapage,
      },
      {
        path: 'about',
        component: About
      },
      {
        path: 'service',
        component: Service
      },
      {
        path: 'pricing',
        component: Pricing
      },
      {
        path: 'contact',
        component: Contact
      },
      {
        path: 'total',
        component: Total
      }
    ],
  },

  {
    path: '**',
    component: Error,
  },

];
