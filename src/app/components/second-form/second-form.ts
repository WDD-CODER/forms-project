import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
type User = {
  name: string
  email: string
  phone: string
  role?: string
}

@Component({
  selector: 'second-form',
  standalone: false,
  templateUrl: './second-form.html',
  styleUrl: './second-form.scss',
})
export class SecondForm {

  form!: FormGroup
  // private fb = inject(FormBuilder)
  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', [Validators.required, onlyLowerCaseLetters], []],
      userInfos: this.fb.array([this.getUserInfo()]),
      role: [''],
    })
  }


  user: User = {
    name: 'dan',
    email: 'dan@dan.com',
    phone: '055-55-22233',
    role: ''
  }

  userToSave: User = this.user

  first = 'im first!'

  getUserInfo(){
    return this.fb.group({
        email: [''],
        phone: [''],
      })
  }

  onSaveUser(form: NgForm) {
    console.log(this.first)
  }

  onCancel() {
  }

onAddUserInfo() {
  (this.form.controls['userInfos'] as any).push(this.getUserInfo())
}


}

function onlyLowerCaseLetters(control: AbstractControl) {
  const isCapitalized = (/[A-z]+/).test(control.value)
  return isCapitalized ? { onlyLowerCaseLetters: ' Only lower case letters are allowed.' }
    : null
}