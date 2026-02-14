import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { IpoDetails } from '../ipo-details/ipo-details';
import { IpoOrderbook } from '../ipo-orderbook/ipo-orderbook';

@Component({
  selector: 'app-ipo-dashboard',
  imports: [
    CommonModule,
    IpoDetails,
    IpoOrderbook
  ],
  templateUrl: './ipo-dashboard.html',
  styleUrl: './ipo-dashboard.css',
})
export class IpoDashboard {
  ipoHeader: string = "ipo";
}
