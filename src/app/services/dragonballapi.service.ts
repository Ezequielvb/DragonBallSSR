import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Character {
  id: number;
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
}

export interface Planet {
  id: number;
  name: string;
  isDestroyed: boolean;
  description: string;
  image: string;
}

export interface ApiResponse<T> {
  items: T[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class DragonballService {
  private apiUrl = 'https://dragonball-api.com/api';

  constructor(private http: HttpClient) {}

  getCharacters(page: number = 1, limit: number = 10): Observable<ApiResponse<Character>> {
    return this.http.get<ApiResponse<Character>>(`${this.apiUrl}/characters?page=${page}&limit=${limit}`);
  }

  getPlanets(page: number = 1, limit: number = 10): Observable<ApiResponse<Planet>> {
    return this.http.get<ApiResponse<Planet>>(`${this.apiUrl}/planets?page=${page}&limit=${limit}`);
  }
}