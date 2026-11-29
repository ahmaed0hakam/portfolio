import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, AfterViewInit, ElementRef, OnDestroy, computed, inject, signal, viewChild } from '@angular/core';
import { ROLES } from '../../data/portfolio.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly fire = viewChild.required<ElementRef<SVGSVGElement>>('fire');
  private readonly reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private readonly touch = matchMedia('(hover: none), (max-width: 760px)').matches;

  readonly mad = signal(false);
  readonly coolLoaded = signal(false);
  readonly flare = signal(false);
  readonly typed = signal(ROLES.calm[0]);
  readonly hint = computed(() => {
    const verb = this.touch ? 'tap' : 'click';
    return this.mad() ? `there it is. ${verb} again to calm down` : `psst, ${verb} the glowing word`;
  });

  private readonly timers = new Set<ReturnType<typeof setTimeout>>();
  private typing?: ReturnType<typeof setTimeout>;
  private word = ROLES.calm[0];
  private nextRole = 1;
  private letters = this.word.length;
  private deleting = true;

  ngAfterViewInit(): void {
    if (this.reduceMotion) {
      this.fire().nativeElement.pauseAnimations?.();
      return;
    }
    this.typing = setTimeout(() => this.type(), 2200);
    if (this.touch) {
      this.later(() => this.flare.set(true), 900);
      this.later(() => this.flare.set(false), 2700);
    }
  }

  ngOnDestroy(): void {
    clearTimeout(this.typing);
    this.timers.forEach(clearTimeout);
    this.document.body.classList.remove('mad');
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
