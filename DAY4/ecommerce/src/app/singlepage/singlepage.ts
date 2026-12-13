import { Component, ChangeDetectorRef } from '@angular/core';
import { Product } from '../product/product';
import { Api } from '../api';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-singlepage',
  styleUrl: './singlepage.css',
  templateUrl: './singlepage.html',
})
export class Singlepage {

  product: any;
  id: any;

  constructor(
    private api_service: Api,
    private cdr: ChangeDetectorRef,
    private ar: ActivatedRoute
  ) {
    this.id = this.ar.snapshot.params['id'];

    this.api_service.getProductId(this.id).subscribe((res: any) => {
      this.product = res;
      this.cdr.detectChanges();
    });
  }

}