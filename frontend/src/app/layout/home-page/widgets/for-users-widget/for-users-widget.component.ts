import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-for-users-widget',
  standalone: true,
  imports: [CommonModule],
  animations: [
    trigger('expandCollapse', [
      state('collapsed', style({
        height: '0',
        overflow: 'hidden',
        opacity: '0',
        padding: '0',
        margin: '0'
      })),
      state('expanded', style({
        height: '*',
        opacity: '1'
      })),
      transition('collapsed <=> expanded', [
        animate('300ms ease-in-out')
      ])
    ])
  ],
  templateUrl: './for-users-widget.component.html',
  styleUrl: './for-users-widget.component.css',
})
export class ForUsersWidgetComponent {
  isUsersSectionExpanded = false;
  isAnimating = false;

  toggleUsersSection() {
    this.isAnimating = true;
    this.isUsersSectionExpanded = !this.isUsersSectionExpanded;

    if (!this.isUsersSectionExpanded) {
      setTimeout(() => {
        this.isAnimating = false;
      }, 300);
    }
  }
}
