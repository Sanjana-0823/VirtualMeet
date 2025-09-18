import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface LoginData {
  username: string;
  password: string;
  rememberMe: boolean;
}

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  standalone: true
})
export class Login implements OnInit {

  loginData: LoginData = {
    username: '',
    password: '',
    rememberMe: false
  };

  isLoading: boolean = false;

  constructor(private router: Router) { }

  ngOnInit(): void {
    // Add any initialization logic here
  }

  onLogin(): void {
    if (this.loginData.username && this.loginData.password) {
      this.isLoading = true;
      
      // Simulate API call
      setTimeout(() => {
        this.isLoading = false;
        console.log('Login data:', this.loginData);
        
        // Navigate to user home after login
        this.router.navigate(['/userhome']);
      }, 2000);
    }
  }

  navigateToHome(): void {
    this.router.navigate(['/landingpage']);
  }

  navigateToSignup(type: string): void {
    console.log(`Navigating to ${type} signup`);
    this.router.navigate(['/register'], { queryParams: { type: type } });
  }

  navigateToContact(): void {
    // For now, navigate back to home and scroll to contact
    this.router.navigate(['/landingpage']);
    setTimeout(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  }

}
