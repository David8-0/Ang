import { Component, signal } from '@angular/core';
import { Child } from '../child/child';
import { ISomeData } from '../../interfaces/isome-data';
import { Wraper } from "../wraper/wraper";

@Component({
  selector: 'app-home',
  imports: [Child, Wraper],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  myNum = signal(0);
  strin = signal("");

  getOutValue(val:ISomeData){
    console.log(val.key);
    console.log(val.number);
    console.log(val.val);
  }

  updateStrin(){
    this.strin.update(prev=>prev+1);
  }
}
