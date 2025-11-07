import { Component, input, model, output, SimpleChanges } from '@angular/core';
import { ISomeData } from '../../interfaces/isome-data';

function trimString(value: string | undefined): string {
  return value?.trim() ?? '';
}

@Component({
  selector: 'app-child',
  standalone: true, 
  imports: [],
  templateUrl: './child.html',
  styleUrls: ['./child.scss'] 
})
export class Child {
  data = input('', { transform: trimString, alias:'tada' }); 
  twoWay = model(0);

  out = output<ISomeData>();

  ngOnChanges(changes:SimpleChanges){
    // for(const inputName in changes){
    //   const inputValues = changes[inputName];
    //   console.log(`Previous ${inputName} == ${inputValues.previousValue}`);
    //   console.log(`Current ${inputName} == ${inputValues.currentValue}`);
    //   console.log(`Is first ${inputName} change == ${inputValues.firstChange}`);
    // }
  }


  clickChild(){
    this.twoWay.update(old=>old+1);
  }

  updateOut(){
    this.out.emit({
      key:1,
      val:"asdasd",
      number:55
    })
  }
}
