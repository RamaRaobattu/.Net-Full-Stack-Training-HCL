import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovieCardComponent } from '../movie-card/movie-card';

interface Movie {
  id: number;
  name: string;
  poster: string;
  language: string;
  genre: string;
  description: string;
  releaseDate: Date;
  duration: number;
  ticketPrice: number;
  discountPercentage: number;
  rating: number;
  availableSeats: number;
  totalSeats: number;
  status: string;
  showTimings: string[];
}

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, FormsModule, MovieCardComponent],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class MoviesComponent {
  selectedLanguage: string = 'All';
  selectedStatus: string = 'All';
  selectedMovie: Movie | null = null;
  bookingMessage: string = '';

  statuses: string[] = ['All', 'Now Showing', 'Coming Soon', 'Housefull'];

  movies: Movie[] = [
    {
      id: 1,
      name: 'Devara Part 1',
      poster: 'https://placehold.co/400x240/1e293b/ffffff?text=Devara',
      language: 'Telugu',
      genre: 'action drama',
      description: 'An epic coastal action saga following a fearless guardian who protects his village from ruthless smugglers across treacherous seas.',
      releaseDate: new Date('2026-09-27'),
      duration: 176,
      ticketPrice: 300,
      discountPercentage: 0.15,
      rating: 8.6,
      availableSeats: 24,
      totalSeats: 50,
      status: 'Now Showing',
      showTimings: ['10:30 AM', '02:00 PM', '06:30 PM', '09:45 PM']
    },
    {
      id: 2,
      name: 'Interstellar Re-Release',
      poster: 'https://placehold.co/400x240/0f172a/38bdf8?text=Interstellar',
      language: 'English',
      genre: 'sci-fi adventure',
      description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanitys survival as Earth becomes uninhabitable.',
      releaseDate: new Date('2026-11-05'),
      duration: 169,
      ticketPrice: 350,
      discountPercentage: 0.10,
      rating: 9.1,
      availableSeats: 5,
      totalSeats: 40,
      status: 'Now Showing',
      showTimings: ['11:00 AM', '03:15 PM', '07:30 PM']
    },
    {
      id: 3,
      name: 'Pushpa 2 The Rule',
      poster: 'https://placehold.co/400x240/7f1d1d/fde047?text=Pushpa+2',
      language: 'Telugu',
      genre: 'action thriller',
      description: 'Pushpa Raj expands his red sandalwood syndicate while facing off against his most ruthless adversary in an explosive clash of power.',
      releaseDate: new Date('2026-12-05'),
      duration: 182,
      ticketPrice: 320,
      discountPercentage: 0,
      rating: 8.8,
      availableSeats: 0,
      totalSeats: 60,
      status: 'Housefull',
      showTimings: ['09:30 AM', '01:00 PM', '05:00 PM', '09:00 PM']
    },
    {
      id: 4,
      name: 'Avatar: Fire and Ash',
      poster: 'https://placehold.co/400x240/064e3b/a7f3d0?text=Avatar+3',
      language: 'English',
      genre: 'fantasy sci-fi',
      description: 'Jake Sully and Neytiri encounter a fierce new Na vi clan inhabiting the volcanic regions of Pandora in a breathtaking new chapter.',
      releaseDate: new Date('2027-01-19'),
      duration: 190,
      ticketPrice: 400,
      discountPercentage: 0.05,
      rating: 8.2,
      availableSeats: 50,
      totalSeats: 50,
      status: 'Coming Soon',
      showTimings: ['TBA']
    },
    {
      id: 5,
      name: 'Dune: Messiah',
      poster: 'https://placehold.co/400x240/78350f/fef3c7?text=Dune+Messiah',
      language: 'English',
      genre: 'epic sci-fi',
      description: 'Paul Atreides navigates the political intrigues and religious consequences of his rise as Emperor across the desert world of Arrakis.',
      releaseDate: new Date('2027-02-14'),
      duration: 158,
      ticketPrice: 380,
      discountPercentage: 0,
      rating: 7.4,
      availableSeats: 40,
      totalSeats: 40,
      status: 'Coming Soon',
      showTimings: ['TBA']
    },
    {
      id: 6,
      name: 'Singham Again',
      poster: 'https://placehold.co/400x240/1e3a8a/ffffff?text=Singham+Again',
      language: 'Hindi',
      genre: 'action cop drama',
      description: 'Bajirao Singham unites a fearless squad of police officers to rescue his loved one and dismantle a dangerous international threat.',
      releaseDate: new Date('2026-11-01'),
      duration: 145,
      ticketPrice: 260,
      discountPercentage: 0.20,
      rating: 6.5,
      availableSeats: 18,
      totalSeats: 45,
      status: 'Now Showing',
      showTimings: ['12:00 PM', '03:30 PM', '07:00 PM']
    },
    {
      id: 7,
      name: 'Amaran',
      poster: 'https://placehold.co/400x240/14532d/dcfce7?text=Amaran',
      language: 'Tamil',
      genre: 'biographical war drama',
      description: 'The inspiring true story of Major Mukund Varadarajan, highlighting his courage, leadership, and deep devotion to his family and nation.',
      releaseDate: new Date('2026-10-31'),
      duration: 167,
      ticketPrice: 220,
      discountPercentage: 0.10,
      rating: 8.7,
      availableSeats: 12,
      totalSeats: 35,
      status: 'Now Showing',
      showTimings: ['10:00 AM', '01:45 PM', '06:00 PM']
    },
    {
      id: 8,
      name: 'Night Shift Mystery',
      poster: 'https://placehold.co/400x240/312e81/e0e7ff?text=Night+Shift',
      language: 'Hindi',
      genre: 'mystery thriller',
      description: 'A security guard working the graveyard shift at an old archive uncovers hidden tapes that connect him to an unsolved disappearance.',
      releaseDate: new Date('2026-12-10'),
      duration: 118,
      ticketPrice: 180,
      discountPercentage: 0.25,
      rating: 4.6,
      availableSeats: 30,
      totalSeats: 35,
      status: 'Now Showing',
      showTimings: ['04:15 PM', '08:30 PM']
    }
  ];

  get languages(): string[] {
    const uniqueLangs = Array.from(new Set(this.movies.map(m => m.language)));
    return ['All', ...uniqueLangs];
  }

  get filteredMovies(): Movie[] {
    return this.movies.filter(movie => {
      const matchLang = this.selectedLanguage === 'All' || movie.language === this.selectedLanguage;
      const matchStatus = this.selectedStatus === 'All' || movie.status === this.selectedStatus;
      return matchLang && matchStatus;
    });
  }

  handleBookTicket(movie: Movie): void {
    if (movie.availableSeats > 0) {
      movie.availableSeats -= 1;
      this.bookingMessage = `1 ticket booked for "${movie.name}"! Remaining seats: ${movie.availableSeats}`;

      if (movie.availableSeats === 0) {
        movie.status = 'Housefull';
        this.bookingMessage += ' — This show is now Housefull!';
      }

      setTimeout(() => (this.bookingMessage = ''), 4000);
    }
  }

  handleSelectMovie(movie: Movie): void {
    this.selectedMovie = movie;
  }
}
