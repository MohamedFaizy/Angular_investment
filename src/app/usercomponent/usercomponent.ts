import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { calculation } from '../calc.model';

@Component({
  selector: 'app-usercomponent',
  imports: [FormsModule],
  templateUrl: './usercomponent.html',
  styleUrl: './usercomponent.css'
})
export class Usercomponent {
initial='0'
annual='0';
rate='5';
years='10';
@Output () getinput=new EventEmitter<calculation>();
Onsubmit(){
this.getinput.emit({
initial:+ this.initial,
annual:+ this.annual,
rate:+ this.rate,
years:+ this.years,

})

}

}
