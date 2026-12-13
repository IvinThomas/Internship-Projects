import { Component } from '@angular/core';
import { Carousel } from '../carousel/carousel';
import { Accordian } from '../accordian/accordian';
import { Aboutus } from '../aboutus/aboutus';
import { Contact } from '../contact/contact';

@Component({
  imports: [Carousel, Accordian,],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
