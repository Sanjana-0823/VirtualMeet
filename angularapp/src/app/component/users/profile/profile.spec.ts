import { Component } from '@angular/core';

interface User {
  fullName: string;
  email: string;
  username: string;
  role: string;
  phone: string;
  location: string;
  memberSince: string;
  createdAt: string;
  updatedAt: string;
}

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class Profile {
  user: User = {
    fullName: 'John Doe',
    email: 'john@example.com',
    username: 'johndoe',
    role: 'USER',
    phone: '+91 9876543210',
    location: 'Hyderabad, India',
    memberSince: '2025-01-10',
    createdAt: '2025-01-10T10:00:00',
    updatedAt: '2025-09-18T08:00:00'
  };

  logout() {
    console.log('User logged out');
  }

  navigateToUserhome() {}
  navigateToEventListing() {}
  navigateToEventParticipation() {}
  navigateToSupportTicket() {}
  navigateToProfile() {}
  navigateToPoll() {}
  navigateToNotes() {}
}
