import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SOCIALS } from '../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  readonly socials = SOCIALS;
  readonly year = new Date().getFullYear();
}
