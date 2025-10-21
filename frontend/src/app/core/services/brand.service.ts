import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"
import type { Observable } from "rxjs"
import { environment } from "../../../environments/environment"
import type { Brand, BrandCreate } from "../models/brand.model"

interface BrandResponse {
  status: string
  results?: number
  data: {
    brands?: Brand[]
    brand?: Brand
  }
}

@Injectable({
  providedIn: "root",
})
export class BrandService {
  private readonly API_URL = `${environment.apiUrl}/brands`

  constructor(private http: HttpClient) {}

  getAll(): Observable<BrandResponse> {
    return this.http.get<BrandResponse>(this.API_URL)
  }

  getById(id: string): Observable<BrandResponse> {
    return this.http.get<BrandResponse>(`${this.API_URL}/${id}`)
  }

  create(data: BrandCreate): Observable<BrandResponse> {
    return this.http.post<BrandResponse>(this.API_URL, data)
  }

  update(id: string, data: Partial<BrandCreate>): Observable<BrandResponse> {
    return this.http.patch<BrandResponse>(`${this.API_URL}/${id}`, data)
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`)
  }
}
