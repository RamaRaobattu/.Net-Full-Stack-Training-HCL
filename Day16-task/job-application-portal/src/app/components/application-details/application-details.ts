import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  ActivatedRoute,
  RouterLink
} from '@angular/router';

import { ApplicationService }
  from '../../services/application';

import { JobApplication }
  from '../../models/application';

import { ExperiencePipe }
  from '../../pipes/experience-pipe';

@Component({
  selector: 'app-application-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ExperiencePipe
  ],
  templateUrl: './application-details.html'
})
export class ApplicationDetails {

  application: JobApplication | undefined;

  constructor(
    private route: ActivatedRoute,
    private service: ApplicationService
  ) {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.application =
      this.service.getApplicationById(id);
  }
}
