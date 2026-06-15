import { Pipe, PipeTransform } from '@angular/core';
import { getFullName } from '../../core/models/contact.model';

@Pipe({ name: 'fullName', standalone: true })
export class FullNamePipe implements PipeTransform {
  transform(contact: { firstName: string; lastName: string } | null | undefined): string {
    if (!contact) return '';
    return getFullName(contact);
  }
}
