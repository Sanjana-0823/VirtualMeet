import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-support-ticket',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './support-ticket.html',
  styleUrl: './support-ticket.scss'
})
export class SupportTicket {
  ticket = {
    subject: '',
    category: 'Technical',
    priority: 'Low',
    description: ''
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

  submitTicket() {
    if (!this.ticket.subject || !this.ticket.description) {
      return;
    }
    console.log('Ticket submitted:', this.ticket);
    alert('Your support ticket has been submitted. We will get back to you soon.');
    this.ticket = { subject: '', category: 'Technical', priority: 'Low', description: '' };
  }
}
