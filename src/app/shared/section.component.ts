import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RevealDirective } from './reveal.directive';

/** A page section hung over a painting, with its heading and gallery placard. */
@Component({
  selector: 'app-section',
  standalone: true,
  imports: [NgTemplateOutlet, RevealDirective],
  templateUrl: './section.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionComponent {
  readonly anchor = input.required<string>();
  readonly heading = input.required<string>();
  readonly lead = input.required<string>();
  readonly art = input.required<string>();
  readonly painting = input.required<string>();
  readonly credit = input.required<string>();
  /** Let the content span the full width instead of the page column. */
  readonly wide = input(false);

  readonly artUrl = computed(() => `url(${this.art()})`);
}
