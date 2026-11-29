import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionComponent } from '../../shared/section.component';
import { period } from '../../data/period';
import { JOBS } from '../../data/portfolio.data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [SectionComponent, RevealDirective],
  templateUrl: './experience.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceComponent {
  readonly jobs = JOBS.map(job => ({ ...job, when: period(job.start, job.end) + (job.note ? ` · ${job.note}` : '') }));
}
