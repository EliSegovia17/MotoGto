import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterLink, RouterLinkActive } from "@angular/router"
import type { AuthService } from "../../../core/services/auth.service"

@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="container navbar-content">
        <a routerLink="/" class="navbar-brand">
          <span class="brand-icon">🏍️</span>
          <span class="brand-text">MotoGto</span>
        </a>

        <button class="navbar-toggle" (click)="toggleMenu()">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div class="navbar-menu" [class.active]="isMenuOpen">
          <div class="navbar-links">
            <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Inicio</a>
            <a routerLink="/motorcycles" routerLinkActive="active">Motocicletas</a>
            <a routerLink="/brands" routerLinkActive="active">Marcas</a>
            <a routerLink="/categories" routerLinkActive="active">Categorías</a>
          </div>

          <div class="navbar-actions">
            @if (authService.isAuthenticated()) {
              <a routerLink="/orders" routerLinkActive="active" class="nav-link">Mis Órdenes</a>
              <a routerLink="/profile" routerLinkActive="active" class="nav-link">Perfil</a>
              
              @if (authService.isAdmin()) {
                <a routerLink="/admin/motorcycles" routerLinkActive="active" class="nav-link admin-link">Admin</a>
              }
              
              <button class="btn btn-outline" (click)="logout()">Cerrar Sesión</button>
            } @else {
              <a routerLink="/login" class="btn btn-outline">Iniciar Sesión</a>
              <a routerLink="/register" class="btn btn-primary">Registrarse</a>
            }
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [
    `
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background: white;
      box-shadow: var(--shadow);
      z-index: 1000;
    }

    .navbar-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem;
      gap: 2rem;
    }

    .navbar-brand {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color);
    }

    .brand-icon {
      font-size: 2rem;
    }

    .navbar-toggle {
      display: none;
      flex-direction: column;
      gap: 4px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
    }

    .navbar-toggle span {
      width: 25px;
      height: 3px;
      background: var(--text-dark);
      border-radius: 2px;
      transition: all 0.3s ease;
    }

    .navbar-menu {
      display: flex;
      align-items: center;
      gap: 2rem;
      flex: 1;
      justify-content: space-between;
    }

    .navbar-links {
      display: flex;
      gap: 1.5rem;
    }

    .navbar-links a,
    .nav-link {
      text-decoration: none;
      color: var(--text-dark);
      font-weight: 500;
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      transition: all 0.3s ease;
    }

    .navbar-links a:hover,
    .nav-link:hover {
      background: var(--accent-color);
      color: var(--primary-color);
    }

    .navbar-links a.active {
      color: var(--primary-color);
      font-weight: 700;
    }

    .navbar-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .admin-link {
      background: var(--primary-color);
      color: white !important;
    }

    .admin-link:hover {
      background: #d62839;
    }

    @media (max-width: 768px) {
      .navbar-toggle {
        display: flex;
      }

      .navbar-menu {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        flex-direction: column;
        padding: 1rem;
        box-shadow: var(--shadow);
        transform: translateY(-100%);
        opacity: 0;
        pointer-events: none;
        transition: all 0.3s ease;
      }

      .navbar-menu.active {
        transform: translateY(0);
        opacity: 1;
        pointer-events: all;
      }

      .navbar-links,
      .navbar-actions {
        flex-direction: column;
        width: 100%;
      }

      .navbar-links a,
      .nav-link,
      .btn {
        width: 100%;
        text-align: center;
      }
    }
  `,
  ],
})
export class NavbarComponent {
  isMenuOpen = false

  constructor(public authService: AuthService) {}

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen
  }

  logout(): void {
    this.authService.logout()
    this.isMenuOpen = false
  }
}
