import { Routes } from '@angular/router';

import { HomeComponent } from './components/home/home';
import { ShowsComponent } from './components/shows/shows';
import { ShowDetailsComponent } from './components/show-details/show-details';
import { EpisodesComponent } from './components/episodes/episodes';

export const routes: Routes = [

  {
    path: '',
    component: HomeComponent
  },

  {
    path: 'shows',
    component: ShowsComponent
  },

  {
    path: 'shows/:id',
    component: ShowDetailsComponent
  },

  {
    path: 'episodes/:id',
    component: EpisodesComponent
  },

  {
    path: '**',
    redirectTo: ''
  }

];
