import { Component } from '@angular/core';
import {FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone:true,
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {

  constructor(private fb: FormBuilder){
    this.form = this.fb.group({
      
    })
  }

  public form: FormGroup;
}
