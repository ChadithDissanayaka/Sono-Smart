import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-widget.html',
  styleUrl: './about-widget.css',
})
export class AboutWidget {}
