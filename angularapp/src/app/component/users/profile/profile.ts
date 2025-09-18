import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile {
  user = {
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    username: 'johndoe',
    role: 'User',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    memberSince: 'Jan 2023'
  };
  constructor(private router: Router) {}

  // Navigation methods
  navigateToEventListing() {
    this.router.navigate(['/eventlisting']);
  }

  navigateToProfile() {
    this.router.navigate(['/profile']);
  }

  navigateToSupportTicket() {
    this.router.navigate(['/support-ticket']);
  }

  navigateToEventParticipation() {
    this.router.navigate(['/eventparticipation']);
  }

  navigateToUserhome() {
    this.router.navigate(['/userhome']);
  }

  navigateToPoll() {
    this.router.navigate(['/poll']);
  }

  navigateToNotes() {
    this.router.navigate(['/notes']);
  }

  logout() {
    // Implement logout logic
    console.log('User logged out');
    this.router.navigate(['/landingpage']);
  }
}
