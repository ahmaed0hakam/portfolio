import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionComponent } from '../../shared/section.component';
import { AWARDS, IMG } from '../../data/portfolio.data';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [SectionComponent, RevealDirective],
  templateUrl: './achievements.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AchievementsComponent {
  readonly img = IMG;
  readonly awards = AWARDS;
}
