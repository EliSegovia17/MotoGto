import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import type { ReviewService } from "../../../core/services/review.service"
import type { MotorcycleService } from "../../../core/services/motorcycle.service"
import type { Review } from "../../../core/models/review.model"
import type { Motorcycle } from "../../../core/models/motorcycle.model"

@Component({
  selector: "app-admin-reviews",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <div class="admin-header">
        <h1>Administrar Reseñas</h1>
      </div>

      <div class="filter-section">
        <label>Filtrar por motocicleta:</label>
        <select class="form-control" [(ngModel)]="selectedMotorcycleId" (ngModelChange)="filterReviews()">
          <option value="">Todas las motocicletas</option>
          @for (motorcycle of motorcycles; track motorcycle._id) {
            <option [value]="motorcycle._id">{{ motorcycle.name }}</option>
          }
        </select>
      </div>

      @if (loading) {
        <div class="spinner"></div>
      } @else if (filteredReviews.length > 0) {
        <div class="reviews-grid">
          @for (review of filteredReviews; track review._id) {
            <div class="card review-card">
              <div class="review-header">
                <div>
                  <h3>{{ review.title }}</h3>
                  <p class="review-author">Por: {{ review.user.name }}</p>
                  <p class="review-rating">{{ '⭐'.repeat(review.rating) }}</p>
                </div>
                <div class="review-status" [class.approved]="review.isApproved" [class.pending]="!review.isApproved">
                  {{ review.isApproved ? 'Aprobada' : 'Pendiente' }}
                </div>
              </div>

              <p class="review-comment">{{ review.comment }}</p>
              <p class="review-date">{{ review.createdAt | date:'dd/MM/yyyy' }}</p>

              <div class="review-actions">
                @if (!review.isApproved) {
                  <button class="btn btn-primary btn-sm" (click)="approveReview(review._id)">
                    Aprobar
                  </button>
                }
                <button class="btn btn-outline btn-sm" (click)="deleteReview(review._id)">
                  Eliminar
                </button>
              </div>
            </div>
          }
        </div>
      } @else {
        <p class="text-center">No hay reseñas para mostrar</p>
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

    .filter-section {
      margin-bottom: 2rem;
      max-width: 400px;
    }

    .filter-section label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 600;
    }

    .reviews-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 1.5rem;
    }

    .review-card {
      padding: 1.5rem;
    }

    .review-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      margin-bottom: 1rem;
    }

    .review-header h3 {
      color: var(--secondary-color);
      margin-bottom: 0.25rem;
    }

    .review-author {
      color: #666;
      font-size: 0.875rem;
      margin-bottom: 0.25rem;
    }

    .review-rating {
      font-size: 1.125rem;
    }

    .review-status {
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      font-weight: 600;
      font-size: 0.875rem;
    }

    .review-status.approved {
      background: var(--success);
      color: white;
    }

    .review-status.pending {
      background: var(--warning);
      color: #000;
    }

    .review-comment {
      color: #333;
      line-height: 1.6;
      margin-bottom: 0.5rem;
    }

    .review-date {
      color: #999;
      font-size: 0.875rem;
      margin-bottom: 1rem;
    }

    .review-actions {
      display: flex;
      gap: 0.5rem;
    }

    .btn-sm {
      padding: 0.5rem 1rem;
      font-size: 0.875rem;
      flex: 1;
    }
  `,
  ],
})
export class AdminReviewsComponent implements OnInit {
  motorcycles: Motorcycle[] = []
  allReviews: Review[] = []
  filteredReviews: Review[] = []
  loading = true
  selectedMotorcycleId = ""

  constructor(
    private reviewService: ReviewService,
    private motorcycleService: MotorcycleService,
  ) {}

  ngOnInit(): void {
    this.loadMotorcycles()
  }

  loadMotorcycles(): void {
    this.motorcycleService.getAll().subscribe({
      next: (response) => {
        this.motorcycles = response.data.motorcycles || []
        if (this.motorcycles.length > 0) {
          this.loadAllReviews()
        } else {
          this.loading = false
        }
      },
    })
  }

  loadAllReviews(): void {
    const reviewPromises = this.motorcycles.map((motorcycle) =>
      this.reviewService.getByMotorcycle(motorcycle._id).toPromise(),
    )

    Promise.all(reviewPromises).then((responses) => {
      this.allReviews = responses.flatMap((response) => response?.data.reviews || [])
      this.filteredReviews = this.allReviews
      this.loading = false
    })
  }

  filterReviews(): void {
    if (this.selectedMotorcycleId) {
      this.reviewService.getByMotorcycle(this.selectedMotorcycleId).subscribe({
        next: (response) => {
          this.filteredReviews = response.data.reviews || []
        },
      })
    } else {
      this.filteredReviews = this.allReviews
    }
  }

  approveReview(id: string): void {
    this.reviewService.approve(id).subscribe({
      next: () => {
        alert("Reseña aprobada")
        this.loadAllReviews()
      },
    })
  }

  deleteReview(id: string): void {
    if (confirm("¿Estás seguro de eliminar esta reseña?")) {
      this.reviewService.delete(id).subscribe({
        next: () => {
          this.loadAllReviews()
          alert("Reseña eliminada")
        },
      })
    }
  }
}
