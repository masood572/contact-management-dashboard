import { Component, input, output } from '@angular/core';
import { ContactListItem } from '../../../../core/services/contact.service';
import { ContactAvatarComponent } from '../../../../shared/components/contact-avatar/contact-avatar.component';
import { FullNamePipe } from '../../../../shared/pipes/full-name.pipe';

@Component({
  selector: 'app-contact-list-item',
  standalone: true,
  imports: [ContactAvatarComponent, FullNamePipe],
  templateUrl: './contact-list-item.component.html',
})
export class ContactListItemComponent {
  readonly contact = input.required<ContactListItem>();
  readonly selected = input(false);
  readonly select = output<string>();

  protected rowClass(): string {
    return this.selected()
      ? 'border border-brand-200 bg-brand-100'
      : 'border border-gray-200 bg-white hover:border-gray-300';
  }

  protected actionIconClass(): string {
    return this.selected()
      ?  'bg-brand-50 text-brand-500 border border-gray-200'
      : 'bg-white text-brand-600 border border-gray-200';
  }
}
