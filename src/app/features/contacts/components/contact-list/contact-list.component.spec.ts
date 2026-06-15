import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BehaviorSubject, of } from 'rxjs';
import { ContactListComponent } from './contact-list.component';
import { ContactService } from '../../../../core/services/contact.service';

describe('ContactListComponent', () => {
  let fixture: ComponentFixture<ContactListComponent>;

  const contacts = [
    {
      id: '1',
      firstName: 'Johanna',
      lastName: 'Stevens',
      jobTitle: 'UI/UX Designer',
      status: 'active',
      primaryEmail: 'johanna@example.com',
    },
    {
      id: '2',
      firstName: 'Nicholas',
      lastName: 'Gordon',
      jobTitle: 'Developer',
      status: 'active',
      primaryEmail: 'nicholas@example.com',
    },
  ];

  beforeEach(async () => {
    const contactServiceStub = {
      loadContacts: jasmine.createSpy('loadContacts').and.returnValue(of(contacts)),
      loading$: of('success' as const),
      error$: of(null),
      selectedContactId$: new BehaviorSubject('1').asObservable(),
      contacts$: new BehaviorSubject(contacts).asObservable(),
      searchContacts: ContactService.prototype.searchContacts,
    };

    await TestBed.configureTestingModule({
      imports: [ContactListComponent],
      providers: [
        provideZonelessChangeDetection(),
        { provide: ContactService, useValue: contactServiceStub },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactListComponent);
    fixture.detectChanges();
  });

  it('renders contacts after load', () => {
    const items = fixture.nativeElement.querySelectorAll('app-contact-list-item');
    expect(items.length).toBe(2);
  });

  it('filters contacts when searching', () => {
    fixture.componentInstance.onSearchChange('Johanna');
    fixture.detectChanges();
    const items = fixture.nativeElement.querySelectorAll('app-contact-list-item');
    expect(items.length).toBe(1);
  });
});
