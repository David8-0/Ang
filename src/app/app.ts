import { UserService } from './services/userService';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Servoca } from './services/servoca';
import { Toaster } from './components/toaster/toaster';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Toaster],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ang-20');
  firstName = signal('Morgan');
  isDisabled = signal(true);
  computedFirstName = computed(()=>this.firstName().toUpperCase());
  private srvoca = inject(Servoca);
  result = signal(0);

  constructor(public userService :UserService ){}

  clickDiv(){
    this.isDisabled.update(a=>!a);
  }

  increment(){
    this.result.update(e=>this.srvoca.add(4,e));
  }

}
