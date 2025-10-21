import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"
import type { Observable } from "rxjs"
import { environment } from "../../../environments/environment"
import type { Order, OrderCreate, OrderStatus } from "../models/order.model"

interface OrderResponse {
  status: string
  results?: number
  data: {
    orders?: Order[]
    order?: Order
  }
}

@Injectable({
  providedIn: "root",
})
export class OrderService {
  private readonly API_URL = `${environment.apiUrl}/orders`

  constructor(private http: HttpClient) {}

  getAll(): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(this.API_URL)
  }

  getMyOrders(): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(`${this.API_URL}/my-orders`)
  }

  getById(id: string): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(`${this.API_URL}/${id}`)
  }

  create(data: OrderCreate): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(this.API_URL, data)
  }

  updateStatus(id: string, status: OrderStatus): Observable<OrderResponse> {
    return this.http.patch<OrderResponse>(`${this.API_URL}/${id}/status`, { status })
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`)
  }
}
