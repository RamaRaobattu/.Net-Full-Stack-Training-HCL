import { Injectable } from '@angular/core';
import { JobApplication } from '../models/application';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {

  private applications: JobApplication[] = [];
  private nextId = 1;

  addApplication(
    application: Omit<JobApplication, 'id'>
  ): void {

    this.applications.push({
      ...application,
      id: this.nextId++
    });
  }

  getAllApplications(): JobApplication[] {
    return this.applications;
  }

  getApplicationById(
    id: number
  ): JobApplication | undefined {

    return this.applications.find(
      app => app.id === id
    );
  }

  deleteApplication(id: number): void {

    this.applications = this.applications.filter(
      app => app.id !== id
    );
  }
}