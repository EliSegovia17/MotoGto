import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import type { OrderService } from "../../../core/services/order.service"
import { type Order, OrderStatus } from "../../../core/models/order.model"

@Component({
  selector: "app-order-list",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <div class="page-header">
        <h1>Mis Órdenes</h1>
        <p>Historial de compras</p>
      </div>

      @if (loading) {
        <div class="spinner"></div>
      } @else if (orders.length > 0) {
        <div class="orders-list">
          @for (order of orders; track order._id) {
            <div class="card order-card">
              <div class="order-header">
                <div>
                  <h3>Orden #{{ order._id.slice(-8) }}</h3>
                  <p class="order-date">{{ order.createdAt | date:'dd/MM/yyyy HH:mm' }}</p>
                </div>
                <div class="order-status" [class]="'status-' + order.status">
                  {{ getStatusLabel(order.status) }}
                </div>
              </div>

              <div class="order-items">
                @for (item of order.items; track $index) {
                  <div class="order-item">
                    <div class="item-image">
                      <img [src]="item.motorcycle.images[0] || '/placeholder.svg?key=order'" 
                           [alt]="item.motorcycle.name">
                    </div>
                    <div class="item-info">
                      <h4>{{ item.motorcycle.name }}</h4>
                      <p>{{ item.motorcycle.model }}</p>
                      <p>Cantidad: {{ item.quantity }}</p>
                    </div>
                    <div class="item-price">
                      \${{ (item.price * item.quantity).toLocaleString() }}
                    </div>
                  </div>
                }
              </div>

              <div class="order-footer">
                <div class="order-address">
                  <strong>Dirección de envío:</strong>
                  <p>{{ order.shippingAddress.street }}</p>
                  <p>{{ order.shippingAddress.city }}, {{ order.shippingAddress.state }}</p>
                  <p>{{ order.shippingAddress.zipCode }}, {{ order.shippingAddress.country }}</p>
                </div>
                <div class="order-total">
                  <strong>Total:</strong>
                  <p class="total-amount">\${{ order.totalAmount.toLocaleString() }}</p>
                </div>
              </div>
            </div>
          }
        </div>
      } @else {
        <div class="empty-state">
          <p>No tienes órdenes aún</p>
          <a href="/motorcycles" class="btn btn-primary">Explorar Motocicletas</a>
        </div>
      }
    </div>
  `,
  styles: [
    `
    .page-header {
      text-align: center;
      margin: 3rem 0;
    }

    .page-header h1 {
      color: var(--secondary-color);
      margin-bottom: 0.5rem;
    }

    .orders-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .order-card {
      padding: 2rem;
    }

    .order-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid var(--border-color);
    }

    .order-header h3 {
      color: var(--secondary-color);
      margin-bottom: 0.25rem;
    }

    .order-date {
      color: #666;
      font-size: 0.875rem;
    }

    .order-status {
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      font-weight: 600;
      font-size: 0.875rem;
    }

    .status-pending { background: var(--warning); color: #000; }
    .status-confirmed { background: #4CAF50; color: white; }
    .status-processing { background: #2196F3; color: white; }
    .status-shipped { background: #9C27B0; color: white; }
    .status-delivered { background: var(--success); color: white; }
    .status-cancelled { background: var(--error); color: white; }

    .order-items {
      margin-bottom: 1.5rem;
    }

    .order-item {
      display: flex;
      gap: 1rem;
      padding: 1rem;
      background: var(--accent-color);
      border-radius: 0.5rem;
      margin-bottom: 0.5rem;
    }

    .item-image {
      width: 80px;
      height: 80px;
      border-radius: 0.5rem;
      overflow: hidden;
    }

    .item-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .item-info {
      flex: 1;
    }

    .item-info h4 {
      margin-bottom: 0.25rem;
    }

    .item-info p {
      color: #666;
      font-size: 0.875rem;
      margin-bottom: 0.25rem;
    }

    .item-price {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--secondary-color);
    }

    .order-footer {
      display: flex;
      justify-content: space-between;
      padding-top: 1rem;
      border-top: 2px solid var(--border-color);
    }

    .order-address p {
      margin-bottom: 0.25rem;
      color: #666;
      font-size: 0.875rem;
    }

    .order-total {
      text-align: right;
    }

    .total-amount {
      font-size: 1.75rem;
      font-weight: 700;
      color: var(--primary-color);
      margin-top: 0.5rem;
    }

    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
    }

    .empty-state p {
      font-size: 1.125rem;
      color: #666;
      margin-bottom: 1.5rem;
    }

    @media (max-width: 768px) {
      .order-header,
      .order-footer {
        flex-direction: column;
        gap: 1rem;
      }

      .order-item {
        flex-direction: column;
        text-align: center;
      }

      .item-image {
        margin: 0 auto;
      }
    }
  `,
  ],
})
export class OrderListComponent implements OnInit {
  orders: Order[] = []
  loading = true

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders()
  }

  loadOrders(): void {
    this.orderService.getMyOrders().subscribe({
      next: (response) => {
        this.orders = response.data.orders || []
        this.loading = false
      },
      error: () => {
        this.loading = false
      },
    })
  }

  getStatusLabel(status: OrderStatus): string {
    const labels: Record<OrderStatus, string> = {
      [OrderStatus.PENDING]: "Pendiente",
      [OrderStatus.CONFIRMED]: "Confirmada",
      [OrderStatus.PROCESSING]: "En Proceso",
      [OrderStatus.SHIPPED]: "Enviada",
      [OrderStatus.DELIVERED]: "Entregada",
      [OrderStatus.CANCELLED]: "Cancelada",
    }
    return labels[status]
  }
}
