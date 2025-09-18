import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  category: string;
  participants: number;
  image: string;
  isPastEvent?: boolean;
  recordingUrl?: string;
  materials?: string[];
}

@Component({
  selector: 'app-event-listing',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './event-listing.html',
  styleUrl: './event-listing.scss'
})
export class EventListing {
  searchQuery: string = '';
  currentFilter: string = 'all';
  
  events: Event[] = [
    // Upcoming Events
    {
      id: 1,
      title: 'Tech Conference 2024',
      description: 'Join industry leaders for cutting-edge discussions on the latest technology trends and innovations.',
      date: 'Dec 15, 2024',
      time: '10:00 AM - 5:00 PM',
      category: 'Technology',
      participants: 250,
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      isPastEvent: false
    },
    {
      id: 2,
      title: 'Digital Marketing Webinar',
      description: 'Learn the latest strategies and trends in digital marketing from industry experts.',
      date: 'Dec 12, 2024',
      time: '2:00 PM - 4:00 PM',
      category: 'Marketing',
      participants: 180,
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      isPastEvent: false
    },
    {
      id: 3,
      title: 'Product Launch Event',
      description: 'Be the first to see our latest innovation and get exclusive access to new features.',
      date: 'Dec 18, 2024',
      time: '3:00 PM - 6:00 PM',
      category: 'Product',
      participants: 320,
      image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      isPastEvent: false
    },
    {
      id: 4,
      title: 'Creative Workshop',
      description: 'Hands-on learning and skill development in creative design and digital art.',
      date: 'Dec 20, 2024',
      time: '9:00 AM - 12:00 PM',
      category: 'Workshop',
      participants: 45,
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      isPastEvent: false
    },
    {
      id: 5,
      title: 'Networking Mixer',
      description: 'Connect with professionals worldwide and expand your professional network.',
      date: 'Dec 22, 2024',
      time: '6:00 PM - 9:00 PM',
      category: 'Networking',
      participants: 150,
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      isPastEvent: false
    },
    {
      id: 6,
      title: 'Professional Training',
      description: 'Advance your career with expert guidance and industry-specific training sessions.',
      date: 'Dec 25, 2024',
      time: '1:00 PM - 4:00 PM',
      category: 'Training',
      participants: 90,
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      isPastEvent: false
    },
    // Past Events
    {
      id: 7,
      title: 'AI & Machine Learning Summit',
      description: 'Comprehensive exploration of artificial intelligence and machine learning technologies.',
      date: 'Nov 28, 2024',
      time: '9:00 AM - 4:00 PM',
      category: 'Technology',
      participants: 420,
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      isPastEvent: true,
      recordingUrl: 'https://example.com/recording1',
      materials: ['Presentation Slides', 'Code Examples', 'Q&A Transcript']
    },
    {
      id: 8,
      title: 'E-commerce Growth Strategies',
      description: 'Learn proven strategies to scale your online business and increase sales.',
      date: 'Nov 25, 2024',
      time: '2:00 PM - 5:00 PM',
      category: 'Marketing',
      participants: 195,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      isPastEvent: true,
      recordingUrl: 'https://example.com/recording2',
      materials: ['Strategy Guide', 'Templates', 'Case Studies']
    },
    {
      id: 9,
      title: 'UX/UI Design Masterclass',
      description: 'Master the principles of user experience and interface design.',
      date: 'Nov 22, 2024',
      time: '10:00 AM - 3:00 PM',
      category: 'Workshop',
      participants: 85,
      image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      isPastEvent: true,
      recordingUrl: 'https://example.com/recording3',
      materials: ['Design Files', 'Figma Templates', 'Best Practices Guide']
    },
    {
      id: 10,
      title: 'Startup Pitch Competition',
      description: 'Watch innovative startups pitch their ideas to investors and industry experts.',
      date: 'Nov 20, 2024',
      time: '6:00 PM - 9:00 PM',
      category: 'Networking',
      participants: 280,
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      isPastEvent: true,
      recordingUrl: 'https://example.com/recording4',
      materials: ['Pitch Deck Templates', 'Investor Contacts', 'Feedback Summary']
    },
    {
      id: 11,
      title: 'Data Science Bootcamp',
      description: 'Intensive training on data analysis, visualization, and machine learning.',
      date: 'Nov 18, 2024',
      time: '9:00 AM - 5:00 PM',
      category: 'Training',
      participants: 65,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      isPastEvent: true,
      recordingUrl: 'https://example.com/recording5',
      materials: ['Jupyter Notebooks', 'Datasets', 'Exercise Solutions']
    },
    {
      id: 12,
      title: 'Blockchain & Cryptocurrency Forum',
      description: 'Deep dive into blockchain technology and cryptocurrency market trends.',
      date: 'Nov 15, 2024',
      time: '1:00 PM - 6:00 PM',
      category: 'Technology',
      participants: 310,
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      isPastEvent: true,
      recordingUrl: 'https://example.com/recording6',
      materials: ['Technical Whitepapers', 'Market Analysis', 'Code Examples']
    }
  ];

  filteredEvents: Event[] = [...this.events];

  constructor(private router: Router) {
    this.filterEvents();
  }

  filterEvents() {
    let filtered = [...this.events];

    // Apply search filter
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(event => 
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query)
      );
    }

    // Apply category filter
    if (this.currentFilter !== 'all') {
      const today = new Date();
      filtered = filtered.filter(event => {
        const eventDate = new Date(event.date);
        
        switch (this.currentFilter) {
          case 'upcoming':
            return !event.isPastEvent && eventDate >= today;
          case 'past':
            return event.isPastEvent || eventDate < today;
          case 'today':
            return eventDate.toDateString() === today.toDateString();
          case 'this-week':
            const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
            return eventDate >= today && eventDate <= weekFromNow;
          default:
            return true;
        }
      });
    }

    this.filteredEvents = filtered;
  }

  setFilter(filter: string) {
    this.currentFilter = filter;
    this.filterEvents();
  }

  joinEvent(eventId: number) {
    const event = this.events.find(e => e.id === eventId);
    if (event) {
      alert(`You have joined "${event.title}"!`);
      // Here you would typically make an API call to join the event
    }
  }

  viewEventDetails(eventId: number) {
    const event = this.events.find(e => e.id === eventId);
    if (event) {
      let details = `Event Details:\n\n${event.title}\n${event.description}\n\nDate: ${event.date}\nTime: ${event.time}\nParticipants: ${event.participants}`;
      
      if (event.isPastEvent && event.materials) {
        details += `\n\nMaterials Available:\n${event.materials.join('\n')}`;
      }
      
      alert(details);
      // Here you would typically navigate to a detailed event page
    }
  }

  watchRecording(eventId: number) {
    const event = this.events.find(e => e.id === eventId);
    if (event && event.recordingUrl) {
      alert(`Opening recording for "${event.title}"...\n\nRecording URL: ${event.recordingUrl}\n\nMaterials Available:\n${event.materials?.join('\n') || 'No materials available'}`);
      // Here you would typically open the recording URL or navigate to a video player
    }
  }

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
