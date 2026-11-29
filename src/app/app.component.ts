import { DOCUMENT } from '@angular/common';
import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, HostListener, OnDestroy, computed, inject, signal, viewChild } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { period } from './period';
import { AWARDS, COURSES, IMG, JOBS, PROJECTS, ROLES, SECTIONS, SKILLS, SKILL_GROUPS, SOCIALS, VOLUNTEERING } from './portfolio.data';

type Theme = 'dark' | 'light';
const PAGE_TITLE = 'Portfolio | Ahmad Alhafi';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements AfterViewInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly title = inject(Title);
  private readonly root = this.document.documentElement;
  private readonly reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private readonly touch = matchMedia('(hover: none), (max-width: 760px)').matches;

  private readonly fire = viewChild.required<ElementRef<SVGSVGElement>>('fire');
  private readonly gallery = viewChild.required<ElementRef<HTMLElement>>('galleryEl');
  private readonly burger = viewChild.required<ElementRef<HTMLButtonElement>>('burger');

  readonly img = IMG;
  readonly sections = SECTIONS;
  readonly jobs = JOBS.map(job => ({ ...job, when: period(job.start, job.end) + (job.note ? ` · ${job.note}` : '') }));
  readonly skillGroups = SKILL_GROUPS;
  readonly skills = SKILLS;
  readonly projects = PROJECTS;
  readonly awards = AWARDS;
  readonly volunteering = VOLUNTEERING.map(v => ({ ...v, when: period(v.start, v.end) }));
  readonly courses = COURSES;
  readonly socials = SOCIALS;
  readonly year = new Date().getFullYear();

  readonly theme = signal<Theme>(this.root.dataset['theme'] === 'light' ? 'light' : 'dark');
  readonly menuOpen = signal(false);
  readonly mad = signal(false);
  readonly coolLoaded = signal(false);
  readonly flare = signal(false);
  readonly typed = signal(ROLES.calm[0]);
  readonly active = signal('');
  readonly onHero = signal(true);
  readonly showTop = signal(false);
  readonly slide = signal(0);
  readonly hint = computed(() => {
    const verb = this.touch ? 'tap' : 'click';
    return this.mad() ? `there it is. ${verb} again to calm down` : `psst, ${verb} the glowing word`;
  });

  private waiting: HTMLElement[] = [];
  private timers = new Set<ReturnType<typeof setTimeout>>();
  private typing?: ReturnType<typeof setTimeout>;
  private word = ROLES.calm[0];
  private nextRole = 1;
  private letters = this.word.length;
  private deleting = true;

  constructor() {
    this.title.setTitle(PAGE_TITLE);
  }

  ngAfterViewInit(): void {
    if (this.reduceMotion) {
      this.fire().nativeElement.pauseAnimations?.();
    } else {
      // Only hide what is still below the fold, so the hero never depends on this.
      this.waiting = Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('.rv')).filter(el => el.getBoundingClientRect().top > innerHeight);
      this.waiting.forEach(el => el.classList.add('wait'));
      this.typing = setTimeout(() => this.type(), 2200);
      if (this.touch) {
        this.later(() => this.flare.set(true), 900);
        this.later(() => this.flare.set(false), 2700);
      }
    }
    this.later(() => this.onScroll(), 0);
  }

  ngOnDestroy(): void {
    clearTimeout(this.typing);
    this.timers.forEach(clearTimeout);
    this.document.body.classList.remove('mad');
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onScroll(): void {
    this.waiting = this.waiting.filter(el => {
      if (el.getBoundingClientRect().top > innerHeight * 0.94) return true;
      el.classList.remove('wait');
      return false;
    });
    let current = '';
    for (const name of SECTIONS) {
      const section = this.document.getElementById(name.toLowerCase());
      if (section && section.getBoundingClientRect().top < innerHeight * 0.4) current = name;
    }
    this.active.set(current);
    this.onHero.set(scrollY < innerHeight * 0.7);
    this.showTop.set(scrollY > innerHeight * 0.8);
  }

  @HostListener('document:visibilitychange')
  onVisibility(): void {
    this.title.setTitle(this.document.hidden ? 'Bruh, Come back!' : PAGE_TITLE);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!(event.target as Element).closest?.('.nav')) this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.burger().nativeElement.focus();
  }

  toggleTheme(): void {
    const theme: Theme = this.theme() === 'light' ? 'dark' : 'light';
    this.theme.set(theme);
    this.root.dataset['theme'] = theme;
    this.document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f6f3ec' : '#0a0a0a');
    try { localStorage.setItem('theme', theme); } catch { /* storage unavailable */ }
  }

  /** The "art" word: let the madness out. */
  toggleMad(): void {
    this.mad.update(mad => !mad);
    this.coolLoaded.set(true);
    this.document.body.classList.toggle('mad', this.mad());
    this.nextRole = 0;
    if (this.reduceMotion) {
      this.typed.set(this.roles[0]);
      return;
    }
    clearTimeout(this.typing);
    this.deleting = true;
    this.typing = setTimeout(() => this.type(), 200);
  }

  toTop(): void {
    scrollTo({ top: 0 });
  }

  go(index: number): void {
    const el = this.gallery().nativeElement;
    const card = el.children[(index + PROJECTS.length) % PROJECTS.length] as HTMLElement;
    el.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2, behavior: this.reduceMotion ? 'auto' : 'smooth' });
  }

  onGalleryScroll(): void {
    const el = this.gallery().nativeElement;
    const middle = el.scrollLeft + el.clientWidth / 2;
    const distances = Array.from(el.children as HTMLCollectionOf<HTMLElement>, c => Math.abs(c.offsetLeft + c.offsetWidth / 2 - middle));
    this.slide.set(distances.indexOf(Math.min(...distances)));
  }

  private get roles(): string[] {
    return this.mad() ? ROLES.mad : ROLES.calm;
  }

  private type(): void {
    this.letters = Math.max(0, this.letters + (this.deleting ? -1 : 1));
    this.typed.set(this.word.slice(0, this.letters));
    let wait = this.deleting ? 45 : 95;
    if (!this.deleting && this.letters >= this.word.length) {
      this.deleting = true;
      wait = 1900;
    } else if (this.deleting && this.letters === 0) {
      this.deleting = false;
      this.word = this.roles[this.nextRole++ % this.roles.length];
      wait = 350;
    }
    this.typing = setTimeout(() => this.type(), wait);
  }

  private later(run: () => void, ms: number): void {
    this.timers.add(setTimeout(run, ms));
  }
}
