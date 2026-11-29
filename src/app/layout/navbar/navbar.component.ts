import { ChangeDetectionStrategy, Component, ElementRef, HostListener, inject, signal, viewChild } from '@angular/core';
import { ScrollService } from '../../core/scroll.service';
import { ThemeService } from '../../core/theme.service';
import { SECTIONS } from '../../data/portfolio.data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {
  private readonly burger = viewChild.required<ElementRef<HTMLButtonElement>>('burger');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly scroll = inject(ScrollService);
  readonly theme = inject(ThemeService);
  readonly sections = SECTIONS;
  readonly menuOpen = signal(false);

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.burger().nativeElement.focus();
  }
}
