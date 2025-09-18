import { Routes } from '@angular/router';
import { Login } from './component/users/login/login';
import { Register } from './component/users/register/register';
import { Adminlogin } from './component/admin/adminlogin/adminlogin';
import { EventListing } from './component/users/eventlisting/event-listing';

import { Notes } from './component/users/notes/notes';
import { Profile } from './component/users/profile/profile';
import { SupportTicket } from './component/users/support-ticket/support-ticket';
import { LandingPageComponent } from './component/users/landingpage/landing-page';
import { Userhome } from './component/users/userhome/userhome';
import { Eventparticipation } from './component/users/eventparticipation/eventparticipation';
import { Poll } from './component/users/poll/poll';


export const routes: Routes = [
    { path: '', redirectTo: '/landingpage', pathMatch: 'full' },
    { path: 'home', redirectTo: '/landingpage', pathMatch: 'full' },
    { path: 'landingpage', component: LandingPageComponent },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'admin-login', component: Adminlogin },
    { path: 'userhome', component: Userhome },
    { path: 'eventlisting', component: EventListing },
    { path: 'notes', component: Notes },
    { path: 'profile', component: Profile },
    { path: 'poll', component: Poll },
    { path: 'support-ticket', component: SupportTicket },
    { path: 'eventparticipation', component: Eventparticipation },
    { path: '**', redirectTo: '/landingpage'}
];
