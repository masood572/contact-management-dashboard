import { getFullName, getPrimaryEmail, getPrimaryPhone, isPrimaryEmailEntry } from './contact.model';

describe('contact.model helpers', () => {
  it('builds full name', () => {
    expect(getFullName({ firstName: 'Jane', lastName: 'Doe' })).toBe('Jane Doe');
  });

  it('returns primary email when flagged', () => {
    const emails = [
      { id: '1', contactId: '1', email: 'a@test.com', isPrimary: false },
      { id: '2', contactId: '1', email: 'b@test.com', isPrimary: true },
    ];
    expect(getPrimaryEmail(emails)?.email).toBe('b@test.com');
  });

  it('falls back to first phone when none marked primary', () => {
    const phones = [{ number: '+1 111', isPrimary: false }];
    expect(getPrimaryPhone(phones)?.number).toBe('+1 111');
  });

  it('shows primary email badge for flagged or first email', () => {
    const emails = [
      { id: '1', contactId: '1', email: 'a@test.com', isPrimary: false },
      { id: '2', contactId: '1', email: 'b@test.com', isPrimary: true },
    ];
    expect(isPrimaryEmailEntry(emails[1], emails)).toBeTrue();
    expect(isPrimaryEmailEntry(emails[0], emails)).toBeFalse();

    const unmarked = [{ id: '1', contactId: '1', email: 'a@test.com', isPrimary: false }];
    expect(isPrimaryEmailEntry(unmarked[0], unmarked)).toBeTrue();
  });
});
