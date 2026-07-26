import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hero-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-carousel.component.html',
  styleUrl: './hero-carousel.component.css',
})
export class HeroCarouselComponent implements OnInit, OnDestroy {
  constructor(private router: Router) {}

  carouselImages = [
    'home/doctor-crossing-arms-while-holding-stethoscope-white-coat_176474-8491.jpg',
    'home/nurse-using-ultrasonic-device.jpg',
    'home/doctors-nurses-sitting-staircase.jpg',
    'home/wp14337423-utrasound-nurse-wallpapers.jpg'
  ];
  currentSlide = 0;
  autoRotateInterval: any;

  ngOnInit() {
    this.startAutoRotate();
  }

  ngOnDestroy() {
    this.stopAutoRotate();
  }

  prevSlide() {
    this.currentSlide = this.currentSlide === 0 ? this.carouselImages.length - 1 : this.currentSlide - 1;
    this.resetAutoRotate();
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.carouselImages.length;
    this.resetAutoRotate();
  }

  setCurrentSlide(index: number) {
    this.currentSlide = index;
    this.resetAutoRotate();
  }

  startAutoRotate() {
    this.autoRotateInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopAutoRotate() {
    if (this.autoRotateInterval) {
      clearInterval(this.autoRotateInterval);
    }
  }

  resetAutoRotate() {
    this.stopAutoRotate();
    this.startAutoRotate();
  }

  scrollToSolutions() {
    const solutionsSection = document.getElementById('solutions');
    if (solutionsSection) {
      solutionsSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  navigateToScan() {
    this.router.navigate(['/scans']);
  }
}
