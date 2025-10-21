import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"
import type { Observable } from "rxjs"
import { environment } from "../../../environments/environment"
import type { Category, CategoryCreate } from "../models/category.model"

interface CategoryResponse {
  status: string
  results?: number
  data: {
    categories?: Category[]
    category?: Category
  }
}

@Injectable({
  providedIn: "root",
})
export class CategoryService {
  private readonly API_URL = `${environment.apiUrl}/categories`

  constructor(private http: HttpClient) {}

  getAll(): Observable<CategoryResponse> {
    return this.http.get<CategoryResponse>(this.API_URL)
  }

  getById(id: string): Observable<CategoryResponse> {
    return this.http.get<CategoryResponse>(`${this.API_URL}/${id}`)
  }

  create(data: CategoryCreate): Observable<CategoryResponse> {
    return this.http.post<CategoryResponse>(this.API_URL, data)
  }

  update(id: string, data: Partial<CategoryCreate>): Observable<CategoryResponse> {
    return this.http.patch<CategoryResponse>(`${this.API_URL}/${id}`, data)
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`)
  }
}
