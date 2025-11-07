import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Servoca {
  add(x:number,y:number){
    return x+y*2;
  }
}
