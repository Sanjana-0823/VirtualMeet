import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notes',
  imports: [],
  templateUrl: './notes.html',
  styleUrl: './notes.scss'
})
export class Notes {
  constructor(private router: Router) {}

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

  navigateToPoll() {
    this.router.navigate(['/poll']);
  }

  navigateToNotes() {
    this.router.navigate(['/notes']);
  }

  navigateToUserhome() {
    this.router.navigate(['/userhome']);
  }

  logout() {
    console.log('User logged out');
    this.router.navigate(['/landingpage']);
  }
}
