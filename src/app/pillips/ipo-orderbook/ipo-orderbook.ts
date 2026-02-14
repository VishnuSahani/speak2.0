import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-ipo-orderbook',
  imports: [
    CommonModule,
    MatIconModule
  ],
  templateUrl: './ipo-orderbook.html',
  styleUrl: './ipo-orderbook.css',
})
export class IpoOrderbook {

  expendedIndex: number = -1;

  iopExpend(index: number): void {
    this.expendedIndex = this.expendedIndex === index ? -1 : index;
  }

  ipoOrderList: any[] = [
    {
      name: 'IPO Name',
      opendatetime: '2022-01-01',
      minvalue: 1000,
      tradinglot: 10,
      floorprice: 100,
      cuttoff: 200,
      exch: 'NSE',
      issuetype: 'IPO',
      issuesize: 1000,
      freshissue: 1000,
      offerforsale: 1000,
      listingat: 'NSE'
    },
    {
      name: 'IPO Name',
      opendatetime: '2022-01-01',
      minvalue: 1000,
      tradinglot: 10,
      floorprice: 100,
      cuttoff: 200,
      exch: 'NSE',
      issuetype: 'IPO',
      issuesize: 1000,
      freshissue: 1000,
      offerforsale: 1000,
      listingat: 'NSE'
    },
  ];

}
