import { AfterViewInit, Directive, ElementRef, HostListener, inject, signal } from '@angular/core';

/** Fades an element in once it scrolls into view. Elements already on screen are never hidden. */
@Directive({
  selector: '[appReveal]',
  standalone: true,
  host: { class: 'rv', '[class.wait]': 'waiting()' },
})
export class RevealDirective implements AfterViewInit {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  readonly waiting = signal(false);

  ngAfterViewInit(): void {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setTimeout(() => this.waiting.set(this.el.getBoundingClientRect().top > innerHeight));
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  reveal(): void {
    if (this.waiting() && this.el.getBoundingClientRect().top <= innerHeight * 0.94) this.waiting.set(false);
  }
}
