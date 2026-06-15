import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { ContactService } from './contact.service';
import { environment } from '../../../environments/environment';

describe('ContactService', () => {
  let service: ContactService;
  let httpMock: HttpTestingController;

  const contacts = [
    {
      id: '1',
      firstName: 'Jane',
      lastName: 'Doe',
      jobTitle: 'Engineer',
      status: 'active',
      phones: [{ number: '+1 555 0001', isPrimary: true }],
    },
    {
      id: '2',
      firstName: 'John',
      lastName: 'Smith',
      jobTitle: 'Designer',
      status: 'away',
    },
  ];

  const emails = [
    { id: 'e1', contactId: 'contactId 1', email: 'jane@example.com', isPrimary: true },
    { id: 'e2', contactId: 'contactId 2', email: 'john@example.com', isPrimary: true },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
        ContactService,
      ],
    });

    service = TestBed.inject(ContactService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('loads and enriches contacts with primary email', async () => {
    const loadPromise = firstValueFrom(service.loadContacts());

    const contactsReq = httpMock.expectOne(`${environment.apiBaseUrl}/contacts`);
    contactsReq.flush(contacts);
    const emailsReq = httpMock.expectOne(`${environment.apiBaseUrl}/email_addresses`);
    emailsReq.flush(emails);

    const result = await loadPromise;
    expect(result.length).toBe(2);
    expect(result[0].primaryEmail).toBe('jane@example.com');
    expect(result[0].primaryPhone).toBe('+1 555 0001');
  });

  it('filters contacts by search query', async () => {
    const loadPromise = firstValueFrom(service.loadContacts());
    httpMock.expectOne(`${environment.apiBaseUrl}/contacts`).flush(contacts);
    httpMock.expectOne(`${environment.apiBaseUrl}/email_addresses`).flush(emails);
    await loadPromise;

    const filtered = service.searchContacts('designer', await firstValueFrom(service.contacts$));
    expect(filtered.length).toBe(1);
    expect(filtered[0].firstName).toBe('John');
  });

  it('selects first contact after load', async () => {
    const loadPromise = firstValueFrom(service.loadContacts());
    httpMock.expectOne(`${environment.apiBaseUrl}/contacts`).flush(contacts);
    httpMock.expectOne(`${environment.apiBaseUrl}/email_addresses`).flush(emails);
    await loadPromise;

    expect(await firstValueFrom(service.selectedContactId$)).toBe('1');
  });
});
