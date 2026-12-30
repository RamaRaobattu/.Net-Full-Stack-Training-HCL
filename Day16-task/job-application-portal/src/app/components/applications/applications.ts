import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  FormControl,
  ReactiveFormsModule
} from '@angular/forms';

import { RouterLink } from '@angular/router';

import { ApplicationService }
  from '../../services/application';

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './applications.html'
})
export class Applications {

  search = new FormControl('');
  role = new FormControl('');

  constructor(
    public service: ApplicationService
  ) {}

  get filteredApplications() {

    const searchText =
      (this.search.value || '').toLowerCase();

    const selectedRole = this.role.value;

    return this.service.getAllApplications()
      .filter(app => {

        const name =
          app.personalInformation.fullName
            .toLowerCase();

        const matchesName =
          name.includes(searchText);

        const matchesRole =
          !selectedRole ||
          app.professionalInformation.jobRole
            === selectedRole;

        return matchesName && matchesRole;
      });
  }

  deleteApplication(id: number): void {

    if (confirm('Delete this application?')) {
      this.service.deleteApplication(id);
    }
  }
}
