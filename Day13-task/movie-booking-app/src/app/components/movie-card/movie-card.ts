import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieHighlightDirective } from '../../directives/movie-highlight';
import { TrendingMovieDirective } from '../../directives/trending-movie';
import { DurationPipe } from '../../pipes/duration-pipe';
import { DiscountedPricePipe } from '../../pipes/discounted-price-pipe';

interface Movie {
  availableSeats: number;
  totalSeats: number;
  [key: string]: any;
}

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [
    CommonModule,
    MovieHighlightDirective,
    TrendingMovieDirective,
    DurationPipe,
    DiscountedPricePipe
  ],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css'
})
export class MovieCardComponent {
  @Input() movie!: Movie;
  @Output() bookTicket = new EventEmitter<Movie>();
  @Output() selectMovie = new EventEmitter<Movie>();

  onBook(): void {
    this.bookTicket.emit(this.movie);
  }

  onInspect(): void {
    this.selectMovie.emit(this.movie);
  }

  getRatingColor(rating: number): string {
    if (rating >= 8) return 'green';
    if (rating >= 5) return 'orange';
    return 'red';
  }

  getSeatAvailabilityPercent(): number {
    if (!this.movie.totalSeats) return 0;
    return Math.round((this.movie.availableSeats / this.movie.totalSeats) * 100);
  }
}
