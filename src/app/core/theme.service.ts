import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

/** Index.html applies the saved theme before first paint; this keeps it in sync afterwards. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly root = this.document.documentElement;

  readonly current = signal<Theme>(this.root.dataset['theme'] === 'light' ? 'light' : 'dark');

  toggle(): void {
    const theme: Theme = this.current() === 'light' ? 'dark' : 'light';
    this.current.set(theme);
    this.root.dataset['theme'] = theme;
    this.document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f6f3ec' : '#0a0a0a');
    try { localStorage.setItem('theme', theme); } catch { /* storage unavailable */ }
  }
}
