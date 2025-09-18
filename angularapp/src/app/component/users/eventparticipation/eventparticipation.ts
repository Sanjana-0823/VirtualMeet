import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-eventparticipation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './eventparticipation.html',
  styleUrl: './eventparticipation.scss'
})
export class Eventparticipation {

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
