import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule,FormGroup } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {

  registerForm = new FormGroup({
    firstName: new FormControl(''),
    lastName : new FormControl(''),
    address: new FormGroup({
      street: new FormControl(''),
      city: new FormControl(''),
      state: new FormControl(''),
      zip: new FormControl(''),
    }),
  });

  onSubmit() {
    this.updateProfile()
    console.warn(this.registerForm.value);
  }

   updateProfile() {
    this.registerForm.patchValue({
      firstName: 'Nancy',
      address: {
        street: '123 Drew Street',
      },
    });
  }

}
