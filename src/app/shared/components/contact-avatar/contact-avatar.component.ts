import { Component, input } from '@angular/core';
import { ContactStatus } from '../../../core/models/contact.model';

@Component({
  selector: 'app-contact-avatar',
  standalone: true,
  template: `
    <div class="relative inline-flex shrink-0" [class]="sizeClass()">
      @if (avatarUrl()) {
        <img
          [src]="avatarUrl()"
          [alt]="alt()"
          class="h-full w-full rounded-full object-cover"
        />
      } @else {
        <div
          class="flex h-full w-full items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700"
        >
          {{ initials() }}
        </div>
      }
      @if (showStatus()) {
        <span
          class="absolute bottom-0 right-0 block rounded-full ring-2 ring-white"
          [class]="statusDotClass()"
          aria-hidden="true"
        ></span>
      }
    </div>
  `,
})
export class ContactAvatarComponent {
  readonly avatarUrl = input<string | undefined>();
  readonly firstName = input.required<string>();
  readonly lastName = input.required<string>();
  readonly status = input<ContactStatus>('offline');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly showStatus = input(true);
  readonly alt = input('Contact avatar');

  protected sizeClass(): string {
    const sizes = { sm: 'h-10 w-10', md: 'h-12 w-12', lg: 'h-24 w-24' };
    return sizes[this.size()];
  }

  protected initials(): string {
    return `${this.firstName().charAt(0)}${this.lastName().charAt(0)}`.toUpperCase();
  }

  protected statusDotClass(): string {
    const map = {
      active: 'h-2.5 w-2.5 bg-emerald-500',
      away: 'h-2.5 w-2.5 bg-amber-400',
      offline: 'h-2.5 w-2.5 bg-gray-400',
    } as const;

    const key = (this.status() ?? 'offline').toLowerCase();
    const status =
      key.includes('active')
        ? map.active
        : key.includes('away')
          ? map.away
          : key.includes('offline')
            ? map.offline
            : map.offline;

    const dotSize = this.size() === 'lg' ? 'h-3.5 w-3.5' : status.split(' ').slice(0, 2).join(' ');
    const color = status.split(' ').slice(2).join(' ');
    return `${dotSize} ${color}`;
  }
}
