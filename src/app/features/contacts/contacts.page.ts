import { Component, inject, signal } from '@angular/core';
import { ContactService } from '../../core/services/contact.service';
import { ContactDetailsComponent } from './components/contact-details/contact-details.component';
import { ContactListComponent } from './components/contact-list/contact-list.component';
import { ContactsHeaderComponent } from './components/contacts-header/contacts-header.component';

/**
 * ASSUMPTION: /contacts is a single-page master-detail layout rather than
 * separate routes for list and detail. On mobile, selecting a contact hides
 * the list and shows details (responsive toggle).
 */
@Component({
  selector: 'app-contacts-page',
  standalone: true,
  imports: [ContactsHeaderComponent, ContactListComponent, ContactDetailsComponent],
  templateUrl: './contacts.page.html',
})
export class ContactsPageComponent {
  private readonly contactService = inject(ContactService);

  /** Mobile: when true, detail pane replaces the list after user selection. */
  protected readonly showMobileDetails = signal(false);

  onPrevious(): void {
    this.contactService.selectPrevious();
  }

  onNext(): void {
    this.contactService.selectNext();
  }

  onContactSelected(): void {
    this.showMobileDetails.set(true);
  }

  backToList(): void {
    this.showMobileDetails.set(false);
  }
}
