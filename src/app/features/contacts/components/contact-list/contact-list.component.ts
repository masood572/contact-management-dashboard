import { Component, computed, inject, output, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../../../core/services/contact.service';
import { ContactListItemComponent } from '../contact-list-item/contact-list-item.component';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [FormsModule, ContactListItemComponent],
  templateUrl: './contact-list.component.html',
})
export class ContactListComponent {
  private readonly contactService = inject(ContactService);

  readonly contactSelected = output<void>();

  protected readonly searchQuery = signal('');
  protected readonly loading = toSignal(this.contactService.loading$, { initialValue: 'idle' as const });
  protected readonly error = toSignal(this.contactService.error$, { initialValue: null });
  protected readonly selectedContactId = toSignal(this.contactService.selectedContactId$, {
    initialValue: null,
  });

  private readonly contacts = toSignal(this.contactService.contacts$, { initialValue: [] });

  protected readonly filteredContacts = computed(() =>
    this.contactService.searchContacts(this.searchQuery(), this.contacts()),
  );

  constructor() {
    this.contactService.loadContacts().subscribe();
  }

  onSearchChange(value: string): void {
    this.searchQuery.set(value);
  }

  selectContact(id: string): void {
    this.contactService.selectContact(id);
    this.contactSelected.emit();
  }
}
