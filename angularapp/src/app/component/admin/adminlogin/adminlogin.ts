import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-adminlogin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './adminlogin.html',
  styleUrl: './adminlogin.scss'
})
export class Adminlogin {
  creds = { username: '', password: '' };

  constructor(private router: Router) {}

  login() {
    if (!this.creds.username || !this.creds.password) return;
    console.log('Admin login:', this.creds);
    this.router.navigate(['/userhome']);
  }
}
