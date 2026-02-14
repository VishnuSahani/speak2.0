import { Component, OnInit } from '@angular/core';
import { PhillipsServices } from '../phillips-services';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-ipo-order-entry',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './ipo-order-entry.html',
  styleUrl: './ipo-order-entry.css',
})
export class IpoOrderEntry implements OnInit {

  // template driven form
  lot1?: number;
  rate1?: number;
  maxAllowedQty1?: number;
  cutoffflag1: boolean = false;
  totalAmount1?: number;

  lot2?: number;
  rate2?: number;
  maxAllowedQty2?: number;
  cutoffflag2: boolean = false;
  totalAmount2?: number;

  lot3?: number;
  rate3?: number;
  maxAllowedQty3?: number;
  cutoffflag3: boolean = false;
  totalAmount3?: number;

  upiId?: string;

  // reactive form
  bidForm: FormGroup = new FormGroup({
    bidArray: new FormArray([])
  });

  orderDetails: any = null;

  constructor(
    private phillipsService: PhillipsServices,
    private router: Router
  ) { }

  get bidArray() {
    return this.bidForm.controls['bidArray'] as FormArray;
  }

  ngOnInit(): void {
    this.formInit();//form initialization
    this.orderDetails = this.phillipsService.ipoOrderData;
    if (!this.orderDetails) {
      this.router.navigate(['ipo'])
    }

  }

  formInit() {


    for (let i = 0; i < 3; i++) {
      const formArray: FormGroup = new FormGroup({
        bidid: new FormControl(null),
        share: new FormControl(null),
        rate: new FormControl(null),
        quantity: new FormControl(null),
        maxAllowedQty: new FormControl(false),
        cutoffflag: new FormControl(true),
        actioncode: new FormControl(null)
      });

      this.bidArray.push(formArray);

    }
  }


  goBack() {
    this.router.navigate(['ipo'])
  }

}
