import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ShowService } from '../../services/show';
import { Show } from '../../models/show';
import { ShowCard } from '../show-card/show-card';

@Component({
  selector: 'app-shows',
  standalone: true,
  imports: [CommonModule, FormsModule, ShowCard],
  templateUrl: './shows.html',
  styleUrl: './shows.css'
})
export class ShowsComponent implements OnInit {
  shows: Show[] = [];
  searchText = '';
  loading = true;
  error = '';

  constructor(
    private showService: ShowService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadShows();
  }

  loadShows(): void {
    this.loading = true;
    this.error = '';

    this.showService.getAllShows().subscribe({
      next: (data) => {
        this.shows = data.slice(0, 60);
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error(err);
        this.error = 'Unable to load shows.';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  searchShows(): void {
    if (!this.searchText.trim()) {
      this.loadShows();
      return;
    }

    this.loading = true;
    this.error = '';

    this.showService.searchShows(this.searchText).subscribe({
      next: (data) => {
        this.shows = data.map(item => item.show);
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error(err);
        this.error = 'Search failed.';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  resetSearch(): void {
    this.searchText = '';
    this.loadShows();
  }
}
