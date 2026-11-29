import { DOCUMENT } from '@angular/common';
import { AfterViewInit, ChangeDetectionStrategy, Component, HostListener, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ScrollService } from './core/scroll.service';
import { BackToTopComponent } from './layout/back-to-top/back-to-top.component';
import { FooterComponent } from './layout/footer/footer.component';
import { NavbarComponent } from './layout/navbar/navbar.component';
import { AboutComponent } from './sections/about/about.component';
import { AchievementsComponent } from './sections/achievements/achievements.component';
import { CoursesComponent } from './sections/courses/courses.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { HeroComponent } from './sections/hero/hero.component';
import { ProjectsComponent } from './sections/projects/projects.component';
import { SkillsComponent } from './sections/skills/skills.component';
import { VolunteerComponent } from './sections/volunteer/volunteer.component';

const PAGE_TITLE = 'Portfolio | Ahmad Alhafi';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent, HeroComponent, AboutComponent, ExperienceComponent, SkillsComponent,
    ProjectsComponent, AchievementsComponent, VolunteerComponent, CoursesComponent, FooterComponent, BackToTopComponent,
  ],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements AfterViewInit {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly scroll = inject(ScrollService);

  constructor() {
    this.title.setTitle(PAGE_TITLE);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      // The sections render after the browser has already tried to honour the hash.
      if (location.hash) this.document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
      this.scroll.update();
    });
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onScroll(): void {
    this.scroll.update();
  }

  @HostListener('document:visibilitychange')
  onVisibility(): void {
    this.title.setTitle(this.document.hidden ? 'Bruh, Come back!' : PAGE_TITLE);
  }
}
