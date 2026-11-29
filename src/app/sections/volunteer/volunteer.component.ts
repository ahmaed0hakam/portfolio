import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionComponent } from '../../shared/section.component';
import { period } from '../../data/period';
import { VOLUNTEERING } from '../../data/portfolio.data';

@Component({
  selector: 'app-volunteer',
  standalone: true,
  imports: [SectionComponent, RevealDirective],
  templateUrl: './volunteer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VolunteerComponent {
  readonly volunteering = VOLUNTEERING.map(item => ({ ...item, when: period(item.start, item.end) }));
}
