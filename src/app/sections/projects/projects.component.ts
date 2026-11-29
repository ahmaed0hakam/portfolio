import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionComponent } from '../../shared/section.component';
import { IMG, PROJECTS } from '../../data/portfolio.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [SectionComponent, RevealDirective],
  templateUrl: './projects.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  private readonly gallery = viewChild.required<ElementRef<HTMLElement>>('galleryEl');

  readonly img = IMG;
  readonly projects = PROJECTS;
  readonly slide = signal(0);

  go(index: number): void {
    const el = this.gallery().nativeElement;
    const card = el.children[(index + PROJECTS.length) % PROJECTS.length] as HTMLElement;
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  onGalleryScroll(): void {
    const el = this.gallery().nativeElement;
    const middle = el.scrollLeft + el.clientWidth / 2;
    const distances = Array.from(el.children as HTMLCollectionOf<HTMLElement>, card => Math.abs(card.offsetLeft + card.offsetWidth / 2 - middle));
    this.slide.set(distances.indexOf(Math.min(...distances)));
  }
}
