import { Component,Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-tablecomponent',
  imports: [CurrencyPipe],
  templateUrl: './tablecomponent.html',
  styleUrl: './tablecomponent.css'
})
export class Tablecomponent {
  @Input() results?:{
     year: number,
      interest: number,
      valueEndOfYear: number,
      annualInvestment: number,
      totalInterest: number,
      totalAmountInvested: number,

  }[]

}
