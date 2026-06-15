import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ContactService } from '../../../../core/services/contact.service';
import {
  isPrimaryEmailEntry,
  isPrimaryPhoneEntry,
} from '../../../../core/models/contact.model';
import { ContactAvatarComponent } from '../../../../shared/components/contact-avatar/contact-avatar.component';
import { FullNamePipe } from '../../../../shared/pipes/full-name.pipe';

@Component({
  selector: 'app-contact-details',
  standalone: true,
  imports: [ContactAvatarComponent, FullNamePipe],
  templateUrl: './contact-details.component.html',
})
export class ContactDetailsComponent {
  private readonly contactService = inject(ContactService);

  protected readonly contactDetail = toSignal(this.contactService.selectedContactDetail$, {
    initialValue: null,
  });

  protected readonly isPrimaryEmail = isPrimaryEmailEntry;
  protected readonly isPrimaryPhone = isPrimaryPhoneEntry;
}
