import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import {
  BehaviorSubject,
  Observable,
  catchError,
  finalize,
  forkJoin,
  map,
  of,
  shareReplay,
  switchMap,
  tap,
} from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Contact,
  ContactDetail,
  EmailAddress,
  getFullName,
  getPrimaryEmail,
  getPrimaryPhone,
} from '../models/contact.model';

export interface ContactListItem extends Contact {
  primaryEmail?: string;
  primaryPhone?: string;
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiBaseUrl;

  private readonly contactsSubject = new BehaviorSubject<ContactListItem[]>([]);
  private readonly loadingSubject = new BehaviorSubject<LoadingState>('idle');
  private readonly errorSubject = new BehaviorSubject<string | null>(null);
  private readonly selectedIdSubject = new BehaviorSubject<string | null>(null);

  readonly contacts$ = this.contactsSubject.asObservable();
  readonly loading$ = this.loadingSubject.asObservable();
  readonly error$ = this.errorSubject.asObservable();
  readonly selectedContactId$ = this.selectedIdSubject.asObservable();

  readonly selectedContactDetail$: Observable<ContactDetail | null> =
    this.selectedIdSubject.pipe(
      switchMap((id) => {
        if (!id) return of(null);
        return this.getContactDetail(id).pipe(catchError(() => of(null)));
      }),
      shareReplay({ bufferSize: 1, refCount: true }),
    );

  loadContacts(): Observable<ContactListItem[]> {
    this.loadingSubject.next('loading');
    this.errorSubject.next(null);

    return forkJoin({
      contacts: this.http.get<Contact[]>(`${this.apiUrl}/contacts`),
      emails: this.http.get<EmailAddress[]>(`${this.apiUrl}/email_addresses`),
    }).pipe(
      map(({ contacts, emails }) =>
        contacts.map((contact) => this.toListItem(contact, emails)),
      ),
      tap((contacts) => {
        this.contactsSubject.next(contacts);
        this.loadingSubject.next('success');
        if (contacts.length && !this.selectedIdSubject.value) {
          this.selectContact(contacts[0].id);
        }
      }),
      catchError((err: Error) => {
        this.loadingSubject.next('error');
        this.errorSubject.next(err.message ?? 'Failed to load contacts');
        return of([]);
      }),
      finalize(() => {
        if (this.loadingSubject.value === 'loading') {
          this.loadingSubject.next('idle');
        }
      }),
    );
  }

  getContactDetail(id: string): Observable<ContactDetail> {
    return forkJoin({
      contact: this.http.get<Contact>(`${this.apiUrl}/contacts/${id}`),
      emails: this.http.get<EmailAddress[]>(`${this.apiUrl}/email_addresses`),
    }).pipe(
      map(({ contact, emails }) => ({
        ...contact,
        emailAddresses: this.emailsForContact(id, emails),
      })),
    );
  }

  selectContact(id: string): void {
    this.selectedIdSubject.next(id);
  }

  selectNext(): void {
    this.navigateRelative(1);
  }

  selectPrevious(): void {
    this.navigateRelative(-1);
  }

  searchContacts(query: string, contacts: ContactListItem[]): ContactListItem[] {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return contacts;

    return contacts.filter((contact) => {
      const haystack = [
        getFullName(contact),
        contact.jobTitle,
        contact.primaryEmail,
        contact.primaryPhone,
        ...(contact.phones?.map((p) => p.number) ?? []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }

  private navigateRelative(offset: number): void {
    const contacts = this.contactsSubject.value;
    const currentId = this.selectedIdSubject.value;
    if (!contacts.length || !currentId) return;

    const currentIndex = contacts.findIndex((c) => c.id === currentId);
    const nextIndex = Math.min(Math.max(currentIndex + offset, 0), contacts.length - 1);
    this.selectContact(contacts[nextIndex].id);
  }

  private emailsForContact(contactId: string, emails: EmailAddress[]): EmailAddress[] {
    return emails.filter(
      (email) =>
        email.contactId === contactId || email.contactId === `contactId ${contactId}`,
    );
  }

  private toListItem(contact: Contact, emails: EmailAddress[]): ContactListItem {
    const contactEmails = this.emailsForContact(contact.id, emails);
    return {
      ...contact,
      primaryEmail: getPrimaryEmail(contactEmails)?.email,
      primaryPhone: getPrimaryPhone(contact.phones)?.number,
    };
  }
}
