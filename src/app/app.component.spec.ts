import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { period } from './data/period';
import { PROJECTS } from './data/portfolio.data';

describe('AppComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({ imports: [AppComponent] }).compileComponents());

  it('renders the name and every project', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Ahmad');
    expect(el.querySelectorAll('.project').length).toBe(PROJECTS.length);
  });

  it('toggles the art mode', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.art')!.click();
    expect(document.body.classList).toContain('mad');
    fixture.destroy();
    expect(document.body.classList).not.toContain('mad');
  });
});

describe('period', () => {
  it('formats closed and open periods', () => {
    expect(period('2023-02', '2025-07')).toBe('Feb 2023 - Jul 2025 · 2 years 5 months');
    expect(period('2026-03', undefined, new Date(2026, 10, 15))).toBe('Mar 2026 - Present · 8 months');
  });
});
