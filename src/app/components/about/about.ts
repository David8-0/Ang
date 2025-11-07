import { Observable } from 'rxjs';
import { Component } from '@angular/core';
import { IUser, UserService } from '../../services/userService';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {

  constructor(public  userState:UserService){
    
  }

    ngOnInit() {
    // set initial user
    this.userState.setUser({ id: 1, name: 'David',role:'admin' });
  }

  ngOnDestroy(){
    this.changeUser();
  }

  clearUser() {
    this.userState.clearUser();
  }

  changeUser() {
    this.userState.setUser({ id: 2, name: 'John',role:'user' });
  }


}
