import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"
import type { Observable } from "rxjs"
import { environment } from "../../../environments/environment"
import type { Review, ReviewCreate } from "../models/review.model"

interface ReviewResponse {
  status: string
  results?: number
  data: {
    reviews?: Review[]
    review?: Review
  }
}

@Injectable({
  providedIn: "root",
})
export class ReviewService {
  private readonly API_URL = `${environment.apiUrl}/reviews`

  constructor(private http: HttpClient) {}

  getByMotorcycle(motorcycleId: string): Observable<ReviewResponse> {
    return this.http.get<ReviewResponse>(`${this.API_URL}/motorcycle/${motorcycleId}`)
  }

  create(motorcycleId: string, data: ReviewCreate): Observable<ReviewResponse> {
    return this.http.post<ReviewResponse>(`${this.API_URL}/motorcycle/${motorcycleId}`, data)
  }

  update(id: string, data: Partial<ReviewCreate>): Observable<ReviewResponse> {
    return this.http.patch<ReviewResponse>(`${this.API_URL}/${id}`, data)
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`)
  }

  approve(id: string): Observable<ReviewResponse> {
    return this.http.patch<ReviewResponse>(`${this.API_URL}/${id}/approve`, {})
  }
}
