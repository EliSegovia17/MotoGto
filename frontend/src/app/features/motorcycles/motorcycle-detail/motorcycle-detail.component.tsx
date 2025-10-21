import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { type ActivatedRoute, RouterLink } from "@angular/router"
import type { MotorcycleService } from "../../../core/services/motorcycle.service"
import type { ReviewService } from "../../../core/services/review.service"
import type { AuthService } from "../../../core/services/auth.service"
import type { Motorcycle } from "../../../core/models/motorcycle.model"
import type { Review } from "../../../core/models/review.model"
import { type FormBuilder, type FormGroup, ReactiveFormsModule, Validators } from "@angular/forms"

@Component({
  selector: "app-motorcycle-detail",
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  template: `
    <div class="container">
      @if (loading) {
        <div class="spinner"></div>
      } @else if (motorcycle) {
        <div class="detail-container">
           Images 
          <div class="images-section">
            <div class="main-image">
              <img [src]="currentImage || '/classic-motorcycle.png'" 
                   [alt]="motorcycle.name">
            </div>
            @if (motorcycle.images.length > 1) {
              <div class="image-thumbnails">
                @for (image of motorcycle.images; track $index) {
                  <img [src]="image" 
                       [alt]="motorcycle.name"
                       [class.active]="currentImage === image"
                       (click)="currentImage = image">
                }
              </div>
            }
          </div>

           Info 
          <div class="info-section">
            <h1>{{ motorcycle.name }}</h1>
            <p class="brand">{{ motorcycle.brand.name }}</p>
            <p class="model">{{ motorcycle.model }} - {{ motorcycle.year }}</p>
            
            <div class="price-section">
              <p class="price">\${{ motorcycle.price.toLocaleString() }}</p>
              <p class="stock">Stock disponible: {{ motorcycle.stock }}</p>
            </div>

            <div class="description">
              <h3>Descripción</h3>
              <p>{{ motorcycle.description }}</p>
            </div>

            <div class="specifications">
              <h3>Especificaciones</h3>
              <div class="spec-grid">
                <div class="spec-item">
                  <span class="spec-label">Motor:</span>
                  <span class="spec-value">{{ motorcycle.specifications.engine }}</span>
                </div>
                <div class="spec-item">
                  <span class="spec-label">Potencia:</span>
                  <span class="spec-value">{{ motorcycle.specifications.power }}</span>
                </div>
                <div class="spec-item">
                  <span class="spec-label">Peso:</span>
                  <span class="spec-value">{{ motorcycle.specifications.weight }}</span>
                </div>
                <div class="spec-item">
                  <span class="spec-label">Capacidad de combustible:</span>
                  <span class="spec-value">{{ motorcycle.specifications.fuelCapacity }}</span>
                </div>
              </div>
            </div>

            @if (motorcycle.isAvailable && motorcycle.stock > 0) {
              <button class="btn btn-primary btn-large">Comprar Ahora</button>
            } @else {
              <button class="btn btn-secondary btn-large" disabled>No Disponible</button>
            }
          </div>
        </div>

         Reviews Section 
        <div class="reviews-section">
          <h2>Reseñas</h2>

          @if (authService.isUser() && !hasUserReview) {
            <div class="review-form card">
              <h3>Escribe una reseña</h3>
              <form [formGroup]="reviewForm" (ngSubmit)="submitReview()">
                <div class="form-group">
                  <label class="form-label">Calificación</label>
                  <select class="form-control" formControlName="rating">
                    <option value="5">⭐⭐⭐⭐⭐ Excelente</option>
                    <option value="4">⭐⭐⭐⭐ Muy bueno</option>
                    <option value="3">⭐⭐⭐ Bueno</option>
                    <option value="2">⭐⭐ Regular</option>
                    <option value="1">⭐ Malo</option>
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label">Título</label>
                  <input type="text" class="form-control" formControlName="title" placeholder="Resumen de tu experiencia">
                </div>

                <div class="form-group">
                  <label class="form-label">Comentario</label>
                  <textarea class="form-control" formControlName="comment" rows="4" placeholder="Cuéntanos tu experiencia..."></textarea>
                </div>

                <button type="submit" class="btn btn-primary" [disabled]="reviewForm.invalid || submittingReview">
                  {{ submittingReview ? 'Enviando...' : 'Enviar Reseña' }}
                </button>
              </form>
            </div>
          }

          @if (reviews.length > 0) {
            <div class="reviews-list">
              @for (review of reviews; track review._id) {
                <div class="review-card card">
                  <div class="review-header">
                    <div>
                      <h4>{{ review.title }}</h4>
                      <p class="review-author">Por {{ review.user.name }}</p>
                    </div>
                    <div class="review-rating">
                      {{ '⭐'.repeat(review.rating) }}
                    </div>
                  </div>
                  <p class="review-comment">{{ review.comment }}</p>
                  <p class="review-date">{{ review.createdAt | date:'dd/MM/yyyy' }}</p>
                </div>
              }
            </div>
          } @else {
            <p class="text-center">No hay reseñas aún. ¡Sé el primero en dejar una!</p>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
    .detail-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      margin: 3rem 0;
    }

    .main-image {
      width: 100%;
      height: 400px;
      border-radius: 0.75rem;
      overflow: hidden;
      margin-bottom: 1rem;
    }

    .main-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .image-thumbnails {
      display: flex;
      gap: 0.5rem;
    }

    .image-thumbnails img {
      width: 80px;
      height: 80px;
      object-fit: cover;
      border-radius: 0.5rem;
      cursor: pointer;
      border: 2px solid transparent;
      transition: border-color 0.3s ease;
    }

    .image-thumbnails img:hover,
    .image-thumbnails img.active {
      border-color: var(--primary-color);
    }

    .info-section h1 {
      color: var(--secondary-color);
      margin-bottom: 0.5rem;
    }

    .brand {
      color: var(--primary-color);
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 0.25rem;
    }

    .model {
      color: #666;
      margin-bottom: 1.5rem;
    }

    .price-section {
      background: var(--accent-color);
      padding: 1.5rem;
      border-radius: 0.75rem;
      margin-bottom: 2rem;
    }

    .price {
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--secondary-color);
      margin-bottom: 0.5rem;
    }

    .stock {
      color: var(--success);
      font-weight: 600;
    }

    .description,
    .specifications {
      margin-bottom: 2rem;
    }

    .description h3,
    .specifications h3 {
      margin-bottom: 1rem;
      color: var(--secondary-color);
    }

    .spec-grid {
      display: grid;
      gap: 1rem;
    }

    .spec-item {
      display: flex;
      justify-content: space-between;
      padding: 0.75rem;
      background: var(--accent-color);
      border-radius: 0.5rem;
    }

    .spec-label {
      font-weight: 600;
    }

    .btn-large {
      width: 100%;
      padding: 1rem;
      font-size: 1.125rem;
    }

    .reviews-section {
      margin: 4rem 0;
    }

    .reviews-section h2 {
      margin-bottom: 2rem;
    }

    .review-form {
      margin-bottom: 2rem;
    }

    .review-form h3 {
      margin-bottom: 1.5rem;
    }

    .reviews-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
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

    .review-header h4 {
      margin-bottom: 0.25rem;
    }

    .review-author {
      color: #666;
      font-size: 0.875rem;
    }

    .review-rating {
      font-size: 1.25rem;
    }

    .review-comment {
      margin-bottom: 0.5rem;
      line-height: 1.6;
    }

    .review-date {
      color: #999;
      font-size: 0.875rem;
    }

    @media (max-width: 768px) {
      .detail-container {
        grid-template-columns: 1fr;
      }
    }
  `,
  ],
})
export class MotorcycleDetailComponent implements OnInit {
  motorcycle: Motorcycle | null = null
  reviews: Review[] = []
  loading = true
  currentImage = ""
  reviewForm: FormGroup
  submittingReview = false
  hasUserReview = false

  constructor(
    private route: ActivatedRoute,
    private motorcycleService: MotorcycleService,
    private reviewService: ReviewService,
    public authService: AuthService,
    private fb: FormBuilder,
  ) {
    this.reviewForm = this.fb.group({
      rating: [5, Validators.required],
      title: ["", Validators.required],
      comment: ["", Validators.required],
    })
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get("id")
    if (id) {
      this.loadMotorcycle(id)
      this.loadReviews(id)
    }
  }

  loadMotorcycle(id: string): void {
    this.motorcycleService.getById(id).subscribe({
      next: (response) => {
        this.motorcycle = response.data.motorcycle || null
        this.currentImage = this.motorcycle?.images[0] || ""
        this.loading = false
      },
      error: () => {
        this.loading = false
      },
    })
  }

  loadReviews(motorcycleId: string): void {
    this.reviewService.getByMotorcycle(motorcycleId).subscribe({
      next: (response) => {
        this.reviews = response.data.reviews || []
        const currentUserId = this.authService.currentUser()?._id
        this.hasUserReview = this.reviews.some((r) => r.user._id === currentUserId)
      },
    })
  }

  submitReview(): void {
    if (this.reviewForm.valid && this.motorcycle) {
      this.submittingReview = true
      this.reviewService.create(this.motorcycle._id, this.reviewForm.value).subscribe({
        next: () => {
          this.reviewForm.reset({ rating: 5 })
          this.loadReviews(this.motorcycle!._id)
          this.submittingReview = false
          alert("Reseña enviada. Será visible una vez aprobada por un administrador.")
        },
        error: () => {
          this.submittingReview = false
        },
      })
    }
  }
}
