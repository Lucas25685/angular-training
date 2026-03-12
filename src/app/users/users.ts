import { Component } from '@angular/core';
import { UsersService } from '../../services/users-service';
import { User } from './user.model';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';
import { NameFilterPipe } from './name-filter.pipe';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, NameFilterPipe],
  templateUrl: './users.html',
  styleUrls: ['./users.css'],
})
export class Users {
  users$: Observable<User[]>;
  userForm: FormGroup;
  search = '';

  constructor(private usersService: UsersService, private fb: FormBuilder) {
    this.users$ = this.usersService.GetUsers();

    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  get f() {
    return this.userForm.controls;
  }

  onSubmit() {
    if (this.userForm.invalid) return;

    const newUser: User = {
      name: this.f['name'].value,
      username: this.f['name'].value,
      email: this.f['email'].value,
      address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '', lng: '' } },
      phone: '',
      website: '',
      company: { name: '', catchPhrase: '', bs: '' }
    };

    this.usersService.AddUser(newUser);
    this.userForm.reset();
  }
}
