import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Feature {
  title: string;
  description: string;
  icon: string;
}


interface VirtualFeature {
  title: string;
  description: string;
  icon: string;
  details: string[];
  technologies: string[];
}

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.html',
  styleUrls: ['./landing-page.scss'],
  imports: [CommonModule],
  standalone: true
})
export class LandingPageComponent implements OnInit {

  features: Feature[] = [];
  virtualFeatures: VirtualFeature[] = [];
  floatingIcons: string[] = [];

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.floatingIcons = [
      'fas fa-video',
      'fas fa-users',
      'fas fa-microphone',
      'fas fa-camera',
      'fas fa-chart-line',
      'fas fa-globe',
      'fas fa-rocket',
      'fas fa-star'
    ];

    this.virtualFeatures = [
      {
        title: 'Virtual Meetings',
        description: 'Next-generation virtual meeting platform with AI-powered features and immersive 3D environments.',
        icon: 'fas fa-video',
        details: [
          'AI-powered noise cancellation and background replacement',
          'Real-time language translation with 50+ languages',
          'Advanced screen sharing with annotation tools',
          'Breakout rooms with automatic participant management',
          'Meeting recording with AI-generated transcripts',
          'Virtual whiteboard with collaborative editing'
        ],
        technologies: ['AI/ML', 'WebRTC', '3D Graphics', 'Real-time Audio']
      },
      {
        title: 'Virtual Product Launch',
        description: 'Create spectacular product launches with interactive demos, 3D product visualization, and global reach.',
        icon: 'fas fa-rocket',
        details: [
          '3D product visualization and interactive demos',
          'Live Q&A with AI-powered question categorization',
          'Virtual showrooms with 360° product views',
          'Real-time analytics and engagement tracking',
          'Multi-platform streaming to social media',
          'Virtual reality product experiences'
        ],
        technologies: ['VR/AR', '3D Rendering', 'Live Streaming', 'Analytics']
      },
      {
        title: 'Virtual Conference',
        description: 'Host large-scale conferences with multiple tracks, networking lounges, and exhibition halls.',
        icon: 'fas fa-users',
        details: [
          'Multiple concurrent sessions with capacity for 10,000+ attendees',
          'Virtual exhibition halls with interactive booths',
          'AI-powered networking recommendations',
          'Live polling and audience engagement tools',
          'Speaker management and presentation tools',
          'Comprehensive analytics and reporting'
        ],
        technologies: ['Scalable Infrastructure', 'AI Networking', 'Analytics', 'Cloud Computing']
      },
      {
        title: 'Live Streaming',
        description: 'Professional live streaming with multi-platform broadcasting and real-time interaction features.',
        icon: 'fas fa-broadcast-tower',
        details: [
          '4K/8K ultra-high definition streaming',
          'Multi-platform simultaneous broadcasting',
          'Real-time chat and audience interaction',
          'Advanced streaming overlays and graphics',
          'Automatic recording and cloud storage',
          'Bandwidth optimization and adaptive streaming'
        ],
        technologies: ['CDN', 'Adaptive Streaming', 'Real-time Processing', 'Cloud Storage']
      },
      {
        title: 'Online Webinars',
        description: 'Educational webinars with interactive features, certification, and comprehensive learning analytics.',
        icon: 'fas fa-chalkboard-teacher',
        details: [
          'Interactive presentation tools with real-time collaboration',
          'Automated certificate generation and distribution',
          'Advanced polling and survey integration',
          'Learning management system integration',
          'Detailed attendance and engagement analytics',
          'Multi-language support with live translation'
        ],
        technologies: ['LMS Integration', 'Certification', 'Analytics', 'Multi-language']
      }
    ];


    this.features = [
      { title: 'Interactive Polls', description: 'Engage your audience with live polls and real-time feedback.', icon: 'fas fa-poll' },
      { title: 'Live Notes', description: 'Take and save notes during events with collaborative editing.', icon: 'fas fa-sticky-note' },
      { title: 'Support Tickets', description: 'Report issues and get help easily with our support system.', icon: 'fas fa-ticket-alt' },
      { title: 'Event Management', description: 'Create and manage your events seamlessly with our intuitive platform.', icon: 'fas fa-calendar-alt' }
    ];
  }

  onGetStarted(): void {
    console.log('Get Started clicked');
    // Navigate to login page
    this.router.navigate(['/login']);
  }

  navigateToSignup(type: string): void {
    console.log(`Navigating to ${type} signup`);
    this.router.navigate(['/register'], { queryParams: { type: type } });
  }

  navigateToLogin(type: string): void {
    console.log(`Navigating to ${type} login`);
    try {
      this.router.navigate(['/login'], { queryParams: { type: type } });
      console.log('Navigation successful');
    } catch (error) {
      console.error('Navigation error:', error);
    }
  }

  navigateToContact(): void {
    // For now, scroll to contact section or navigate to contact page
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  }


  onFeatureHover(event: any): void {
    const card = event.currentTarget;
    card.classList.add('feature-hovered');
  }

  onFeatureLeave(event: any): void {
    const card = event.currentTarget;
    card.classList.remove('feature-hovered');
  }

}
