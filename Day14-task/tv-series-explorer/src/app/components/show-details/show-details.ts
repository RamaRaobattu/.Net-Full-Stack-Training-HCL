import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ShowService } from '../../services/show';
import { Show } from '../../models/show';

@Component({
  selector: 'app-show-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './show-details.html',
  styleUrl: './show-details.css'
})
export class ShowDetailsComponent implements OnInit {
  show: Show | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private showService: ShowService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.showService.getShowById(id).subscribe({
      next: (data) => {
        this.show = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error(err);
        this.error = 'Show not found.';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }
}
