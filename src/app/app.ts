import { Component } from '@angular/core';
import { Headercomponenet } from './headercomponenet/headercomponenet';
import { Usercomponent } from "./usercomponent/usercomponent";
import { calculation } from './calc.model';
import { Tablecomponent } from "./tablecomponent/tablecomponent";
@Component({
  selector: 'app-root',
  imports: [ Headercomponenet, Usercomponent, Tablecomponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  resultdata?:{
       year: number,
      interest: number,
      valueEndOfYear: number,
      annualInvestment: number,
      totalInterest: number,
      totalAmountInvested: number,


  }[]
 calculateInvestmentResults(data:calculation) {
  const annualData = [];
const{initial,annual,rate,years}=data;
  let investmentValue = initial;

  for (let i = 0; i < years; i++) {
    const year = i + 1;
    const interestEarnedInYear = investmentValue * (rate / 100);
    investmentValue += interestEarnedInYear + annual;
    const totalInterest =
      investmentValue - annual * year - initial;
    annualData.push({
      year: year,
      interest: interestEarnedInYear,
      valueEndOfYear: investmentValue,
      annualInvestment: annual,
      totalInterest: totalInterest,
      totalAmountInvested: initial + annual * year,
    });
  }

  this.resultdata=annualData;
}

}
