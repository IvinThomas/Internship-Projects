import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Aboutus } from './aboutus/aboutus';
import { Contact } from './contact/contact';
import { Product } from './product/product';
import { Singlepage } from './singlepage/singlepage';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: Aboutus },
  { path: 'product', component: Product },
  { path: 'contact', component: Contact },
  { path: 'product/:id', component:Singlepage}
];
