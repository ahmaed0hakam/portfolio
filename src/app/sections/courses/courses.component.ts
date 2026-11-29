import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectionComponent } from '../../shared/section.component';
import { COURSES } from '../../data/portfolio.data';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [SectionComponent, RevealDirective],
  templateUrl: './courses.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CoursesComponent {
  readonly courses = COURSES;
}
