import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import { SECTIONS } from '../data/portfolio.data';

/** Scroll-driven state shared by the navbar and the back-to-top button. */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly document = inject(DOCUMENT);

  readonly active = signal('');
  readonly onHero = signal(true);
  readonly showTop = signal(false);

  update(): void {
    let current = '';
    for (const name of SECTIONS) {
      const section = this.document.getElementById(name.toLowerCase());
      if (section && section.getBoundingClientRect().top < innerHeight * 0.4) current = name;
    }
    this.active.set(current);
    this.onHero.set(scrollY < innerHeight * 0.7);
    this.showTop.set(scrollY > innerHeight * 0.8);
  }

  /** In-page navigation. `<base href>` makes plain "#id" links reload when the URL has a query string. */
  goTo(id: string, event: Event): void {
    event.preventDefault();
    this.document.getElementById(id)?.scrollIntoView();
    history.replaceState(null, '', `${location.pathname}${location.search}#${id}`);
  }

  toTop(): void {
    scrollTo({ top: 0 });
  }
}
