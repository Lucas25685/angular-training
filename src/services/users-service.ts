import { Injectable } from '@angular/core';
import { User } from '../app/users/user.model';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private usersSubject = new BehaviorSubject<User[]>([]);

  constructor(private http: HttpClient) {
    this.fetchInitialUsers();
  }

  private fetchInitialUsers(): void {
    this.http.get<User[]>('https://jsonplaceholder.typicode.com/users').subscribe({
      next: (u) => this.usersSubject.next(u),
      error: (err) => console.error('Error fetching users:', err)
    });
  }

  GetUsers(): Observable<User[]> {
    return this.usersSubject.asObservable();
  }

  AddUser(user: User): void {
    const current = this.usersSubject.value || [];
    this.usersSubject.next([user, ...current]);
  }
}
