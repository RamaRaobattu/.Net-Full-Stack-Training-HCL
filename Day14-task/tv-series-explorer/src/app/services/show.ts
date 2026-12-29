import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Show, SearchResult } from '../models/show';
import { Episode } from '../models/episode';

@Injectable({
  providedIn: 'root'
})
export class ShowService {

  private apiUrl = 'https://api.tvmaze.com';

  constructor(private http: HttpClient) {}

  getAllShows(): Observable<Show[]> {
    return this.http.get<Show[]>(`${this.apiUrl}/shows`);
  }

  getShowById(id: number): Observable<Show> {
    return this.http.get<Show>(`${this.apiUrl}/shows/${id}`);
  }

  searchShows(name: string): Observable<SearchResult[]> {
    return this.http.get<SearchResult[]>(
      `${this.apiUrl}/search/shows?q=${encodeURIComponent(name)}`
    );
  }

  getEpisodesByShowId(id: number): Observable<Episode[]> {
    return this.http.get<Episode[]>(
      `${this.apiUrl}/shows/${id}/episodes`
    );
  }
}
