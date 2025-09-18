import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-poll',
  imports: [],
  templateUrl: './poll.html',
  styleUrl: './poll.scss'
})
export class Poll {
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
