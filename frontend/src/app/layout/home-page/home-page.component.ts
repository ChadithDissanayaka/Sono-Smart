import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutComponent } from './widgets/about-widget/about.component';
import { HeroCarouselComponent } from './widgets/hero-carousel/hero-carousel.component';
import { SolutionsWidgetComponent } from './widgets/solutions-widget/solutions-widget.component';
import { ForUsersWidgetComponent } from './widgets/for-users-widget/for-users-widget.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, AboutComponent, HeroCarouselComponent, SolutionsWidgetComponent, ForUsersWidgetComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
  encapsulation: ViewEncapsulation.None,
})
export class HomeComponent {}
