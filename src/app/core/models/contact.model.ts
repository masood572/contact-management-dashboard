export type ContactStatus = 'active' | 'away' | 'offline' | string;

export interface PhoneNumber {
  number: string;
  isPrimary: boolean;
  label?: string;
}

export interface SocialLinks {
  facebook?: string;
  pinterest?: string;
  twitter?: string;
  linkedin?: string;
  google?: string;
}

/** mockapi.io /contacts object */
export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  jobTitle: string;
  avatarUrl?: string;
  status: ContactStatus;
  bio?: string;
  dial?: string;
  meetingUrl?: string;
  address?: string;
  phones?: PhoneNumber[];
  social?: SocialLinks;
}

/** mockapi.io /email_addresses object */
export interface EmailAddress {
  id: string;
  contactId: string;
  email: string;
  isPrimary: boolean;
  label?: string;
}

export interface ContactDetail extends Contact {
  emailAddresses: EmailAddress[];
}

export function getFullName(contact: Pick<Contact, 'firstName' | 'lastName'>): string {
  return `${contact.firstName} ${contact.lastName}`.trim();
}

export function getPrimaryEmail(emails: EmailAddress[]): EmailAddress | undefined {
  return emails.find((e) => e.isPrimary) ?? emails[0];
}

export function getPrimaryPhone(phones: PhoneNumber[] | undefined): PhoneNumber | undefined {
  if (!phones?.length) return undefined;
  return phones.find((p) => p.isPrimary) ?? phones[0];
}

export function isPrimaryEmailEntry(email: EmailAddress, emails: EmailAddress[]): boolean {
  const primary = getPrimaryEmail(emails);
  return primary?.id === email.id;
}

export function isPrimaryPhoneEntry(phone: PhoneNumber, phones: PhoneNumber[]): boolean {
  const primary = getPrimaryPhone(phones);
  return primary?.number === phone.number;
}
