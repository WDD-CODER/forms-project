import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

type User = {
  name: string
  email: string
  phone: string
  role?: string
}

@Component({
  selector: 'first-form',
  standalone: false,
  templateUrl: './first-form.html',
  styleUrl: './first-form.scss',
})
export class FirstForm {


  user: User = {
    name: 'dan',
    email: 'dan@dan.com',
    phone: '055-55-22233',
    role: ''
  }

  userToSave: User = this.user

  first = 'im first!'
  onSaveUser(form: NgForm) {
    console.log("🚀 ~ FirstForm ~ onSaveUser ~ form:", form.value)
    console.log(this.first)
  }

  onCancel() {
  }

}
