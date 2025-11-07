import { Component, signal } from '@angular/core';
import { NgClass } from "@angular/common";
import { Highlight } from "../../directives/highlight";

@Component({
  selector: 'app-att-directives',
  imports: [NgClass, Highlight],
  templateUrl: './att-directives.html',
  styleUrl: './att-directives.scss'
})
export class AttDirectives {
  divClassName= signal<string>("");
  color='green';


  setBgClass(val:string){
    this.divClassName.set(val);
  }
}
