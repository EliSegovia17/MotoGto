import { Injectable, signal } from "@angular/core"
import type { HttpClient } from "@angular/common/http"
import type { Router } from "@angular/router"
import { type Observable, tap } from "rxjs"
import { environment } from "../../../environments/environment"
import { type User, type LoginRequest, type RegisterRequest, type AuthResponse, UserRole } from "../models/user.model"

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private readonly API_URL = `${environment.apiUrl}/auth`
  private readonly TOKEN_KEY = "motogto_token"

  currentUser = signal<User | null>(null)
  isAuthenticated = signal<boolean>(false)

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {
    this.loadUserFromToken()
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.API_URL}/register`, data)
      .pipe(tap((response) => this.handleAuthSuccess(response)))
  }

  login(data: LoginRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.API_URL}/login`, data)
      .pipe(tap((response) => this.handleAuthSuccess(response)))
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY)
    this.currentUser.set(null)
    this.isAuthenticated.set(false)
    this.router.navigate(["/login"])
  }

  getProfile(): Observable<{ status: string; data: { user: User } }> {
    return this.http.get<{ status: string; data: { user: User } }>(`${this.API_URL}/me`).pipe(
      tap((response) => {
        this.currentUser.set(response.data.user)
        this.isAuthenticated.set(true)
      }),
    )
  }

  updateProfile(data: Partial<User>): Observable<{ status: string; data: { user: User } }> {
    return this.http
      .patch<{ status: string; data: { user: User } }>(`${this.API_URL}/profile`, data)
      .pipe(tap((response) => this.currentUser.set(response.data.user)))
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY)
  }

  isAdmin(): boolean {
    return this.currentUser()?.role === UserRole.ADMIN
  }

  isUser(): boolean {
    const role = this.currentUser()?.role
    return role === UserRole.USER || role === UserRole.ADMIN
  }

  private handleAuthSuccess(response: AuthResponse): void {
    localStorage.setItem(this.TOKEN_KEY, response.data.token)
    this.currentUser.set(response.data.user)
    this.isAuthenticated.set(true)
  }

  private loadUserFromToken(): void {
    const token = this.getToken()
    if (token) {
      this.getProfile().subscribe({
        error: () => this.logout(),
      })
    }
  }
}
