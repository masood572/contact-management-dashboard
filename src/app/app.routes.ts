import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'contacts', pathMatch: 'full' },
  {
    path: 'contacts',
    loadComponent: () =>
      import('./features/contacts/contacts.page').then((m) => m.ContactsPageComponent),
  },
  { path: '**', redirectTo: 'contacts' },
];
