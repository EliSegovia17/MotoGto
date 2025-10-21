import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import type { OrderService } from "../../../core/services/order.service"
import type { Order, OrderStatus } from "../../../core/models/order.model"

@Component({
  selector: "app-admin-orders",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <div class="admin-header">
        <h1>Administrar Órdenes</h1>
      </div>

      @if (loading) {
        <div class="spinner"></div>
      } @else if (orders.length > 0) {
        <div class="orders-grid">
          @for (order of orders; track order._id) {
            <div class="card order-card">
              <div class="order-header">
                <div>
                  <h3>Orden #{{ order._id.slice(-8) }}</h3>
                  <p class="order-customer">Cliente: {{ order.user.name }}</p>
                  <p class="order-date">{{ order.createdAt | date:'dd/MM/yyyy HH:mm' }}</p>
                </div>
                <div class="order-total">
                  <strong>Total</strong>
                  <p>\${{ order.totalAmount.toLocaleString() }}</p>
                </div>
              </div>

              <div class="order-items">
                <strong>Productos:</strong>
                @for (item of order.items; track $index) {
                  <p>{{ item.motorcycle.name }} x{{ item.quantity }}</p>
                }
              </div>

              <div class="order-address">
                <strong>Dirección:</strong>
                <p>{{ order.shippingAddress.street }}, {{ order.shippingAddress.city }}</p>
              </div>

              <div class="order-status-section">
                <label>Estado:</label>
                <select 
                  class="form-control" 
                  [value]="order.status"
                  (change)="updateOrderStatus(order._id, $any($event.target).value)">
                  <option value="pending">Pendiente</option>
                  <option value="confirmed">Confirmada</option>
                  <option value="processing">En Proceso</option>
                  <option value="shipped">Enviada</option>
                  <option value="delivered">Entregada</option>
                  <option value="cancelled">Cancelada</option>
                </select>
              </div>

              <button class="btn btn-outline btn-sm" (click)="deleteOrder(order._id)">
                Eliminar Orden
              </button>
            </div>
          }
        </div>
      } @else {
        <p class="text-center">No hay órdenes registradas</p>
      }
    </div>
  `,
  styles: [
    `
    .admin-header {
      margin: 2rem 0;
    }

    .admin-header h1 {
      color: var(--secondary-color);
    }

    .orders-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 1.5rem;
    }

    .order-card {
      padding: 1.5rem;
    }

    .order-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid var(--border-color);
    }

    .order-header h3 {
      color: var(--secondary-color);
      margin-bottom: 0.25rem;
    }

    .order-customer {
      font-weight: 600;
      color: var(--primary-color);
      margin-bottom: 0.25rem;
    }

    .order-date {
      color: #666;
      font-size: 0.875rem;
    }

    .order-total {
      text-align: right;
    }

    .order-total p {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color);
      margin-top: 0.25rem;
    }

    .order-items,
    .order-address {
      margin-bottom: 1rem;
    }

    .order-items strong,
    .order-address strong {
      display: block;
      margin-bottom: 0.5rem;
      color: var(--secondary-color);
    }

    .order-items p,
    .order-address p {
      color: #666;
      font-size: 0.875rem;
      margin-bottom: 0.25rem;
    }

    .order-status-section {
      margin-bottom: 1rem;
    }

    .order-status-section label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 600;
      color: var(--secondary-color);
    }

    .btn-sm {
      padding: 0.5rem 1rem;
      font-size: 0.875rem;
      width: 100%;
    }
  `,
  ],
})
export class AdminOrdersComponent implements OnInit {
  orders: Order[] = []
  loading = true

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders()
  }

  loadOrders(): void {
    this.orderService.getAll().subscribe({
      next: (response) => {
        this.orders = response.data.orders || []
        this.loading = false
      },
      error: () => {
        this.loading = false
      },
    })
  }

  updateOrderStatus(orderId: string, status: OrderStatus): void {
    this.orderService.updateStatus(orderId, status).subscribe({
      next: () => {
        alert("Estado actualizado")
        this.loadOrders()
      },
    })
  }

  deleteOrder(id: string): void {
    if (confirm("¿Estás seguro de eliminar esta orden?")) {
      this.orderService.delete(id).subscribe({
        next: () => {
          this.loadOrders()
          alert("Orden eliminada")
        },
      })
    }
  }
}
