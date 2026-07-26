import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ApiService } from './infrastructure/api/api.service';
import { CommonModule } from '@angular/common';
import { Header } from './layout/public-layout/header/header';
import { Footer } from './layout/public-layout/footer/footer';
import { AlertHost } from './shared/components/alert-host/alert-host';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, Header, Footer, AlertHost],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  title = 'SonoSmart';
  backendMessage = 'Connecting to backend...';

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.apiService.getHealthStatus().subscribe({
      next: (response) => {
        this.backendMessage = response.message || 'Connected to backend';
      },
      error: (error) => {
        this.backendMessage = 'Error connecting to backend: ' + (error.message || 'Unknown error');
        console.error('Backend connection error:', error);
      }
    });
  }
}
