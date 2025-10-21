import { Injectable } from "@angular/core"
import { type HttpClient, HttpParams } from "@angular/common/http"
import type { Observable } from "rxjs"
import { environment } from "../../../environments/environment"
import type { Motorcycle, MotorcycleCreate } from "../models/motorcycle.model"

interface MotorcycleResponse {
  status: string
  results?: number
  data: {
    motorcycles?: Motorcycle[]
    motorcycle?: Motorcycle
  }
}

@Injectable({
  providedIn: "root",
})
export class MotorcycleService {
  private readonly API_URL = `${environment.apiUrl}/motorcycles`

  constructor(private http: HttpClient) {}

  getAll(filters?: {
    brand?: string
    category?: string
    minPrice?: number
    maxPrice?: number
    search?: string
  }): Observable<MotorcycleResponse> {
    let params = new HttpParams()

    if (filters) {
      if (filters.brand) params = params.set("brand", filters.brand)
      if (filters.category) params = params.set("category", filters.category)
      if (filters.minPrice) params = params.set("minPrice", filters.minPrice.toString())
      if (filters.maxPrice) params = params.set("maxPrice", filters.maxPrice.toString())
      if (filters.search) params = params.set("search", filters.search)
    }

    return this.http.get<MotorcycleResponse>(this.API_URL, { params })
  }

  getById(id: string): Observable<MotorcycleResponse> {
    return this.http.get<MotorcycleResponse>(`${this.API_URL}/${id}`)
  }

  create(data: MotorcycleCreate): Observable<MotorcycleResponse> {
    return this.http.post<MotorcycleResponse>(this.API_URL, data)
  }

  update(id: string, data: Partial<MotorcycleCreate>): Observable<MotorcycleResponse> {
    return this.http.patch<MotorcycleResponse>(`${this.API_URL}/${id}`, data)
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`)
  }
}
