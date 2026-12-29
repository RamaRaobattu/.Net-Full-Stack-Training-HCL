import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ShowService } from '../../services/show';
import { Episode } from '../../models/episode';

@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './episodes.html',
  styleUrl: './episodes.css'
})
export class EpisodesComponent implements OnInit {
  episodes: Episode[] = [];
  showId = 0;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private showService: ShowService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.showId = Number(this.route.snapshot.paramMap.get('id'));

    this.showService.getEpisodesByShowId(this.showId).subscribe({
      next: (data) => {
        this.episodes = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error(err);
        this.error = 'Unable to load episodes.';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }
}
