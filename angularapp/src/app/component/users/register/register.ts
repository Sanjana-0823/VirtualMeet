import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface SignupData {
  name: string;
  email: string;
  contactNumber: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {
  signupData: SignupData = {
    name: '',
    email: '',
    contactNumber: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  };

  isLoading = false;
  showPassword = false;
  showConfirmPassword = false;

  constructor(private router: Router) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onSignup() {
    if (this.signupData.password !== this.signupData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    this.isLoading = true;
    
    // Simulate API call
    setTimeout(() => {
      console.log('Signup data:', this.signupData);
      this.isLoading = false;
      
      // Navigate to event listing after successful signup
      this.router.navigate(['/eventlisting']);
    }, 2000);
  }

  navigateToHome() {
    this.router.navigate(['/landingpage']);
  }

  navigateToSignup(type: string) {
    // Already on signup page
    console.log('Already on signup page');
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }

  navigateToContact() {
    this.router.navigate(['/landingpage']).then(() => {
      setTimeout(() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    });
  }
}
