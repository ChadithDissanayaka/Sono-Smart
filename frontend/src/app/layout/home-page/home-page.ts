import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutWidget } from './widgets/about-widget/about-widget';
import { HeroCarousel } from './widgets/hero-carousel/hero-carousel';
import { SolutionsWidget } from './widgets/solutions-widget/solutions-widget';
import { ForUsersWidget } from './widgets/for-users-widget/for-users-widget';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, AboutWidget, HeroCarousel, SolutionsWidget, ForUsersWidget],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
  encapsulation: ViewEncapsulation.None,
})
export class HomePage {}
