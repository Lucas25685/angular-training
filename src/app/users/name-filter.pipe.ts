import { Pipe, PipeTransform } from '@angular/core';
import { User } from './user.model';

@Pipe({
  name: 'nameFilter',
  standalone: true
})
export class NameFilterPipe implements PipeTransform {
  transform(users: User[] | null | undefined, search?: string): User[] {
    if (!users) return [];
    if (!search) return users;
    const s = search.toLowerCase();
    return users.filter(u => (u.name || '').toLowerCase().includes(s));
  }
}
