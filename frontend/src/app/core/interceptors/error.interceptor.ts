import type { HttpInterceptorFn, HttpErrorResponse } from "@angular/common/http"
import { inject } from "@angular/core"
import { Router } from "@angular/router"
import { catchError, throwError } from "rxjs"

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router)

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      console.error("[v0] HTTP Error:", error)

      let errorMessage = "Ha ocurrido un error"

      if (error.error instanceof ErrorEvent) {
        // Client-side error
        errorMessage = `Error: ${error.error.message}`
      } else {
        // Server-side error
        errorMessage = error.error?.message || `Error ${error.status}: ${error.statusText}`

        // Handle specific status codes
        if (error.status === 401) {
          router.navigate(["/login"])
          errorMessage = "Sesión expirada. Por favor inicia sesión nuevamente."
        } else if (error.status === 403) {
          errorMessage = "No tienes permisos para realizar esta acción."
        } else if (error.status === 404) {
          errorMessage = "Recurso no encontrado."
        } else if (error.status === 500) {
          errorMessage = "Error interno del servidor. Por favor intenta más tarde."
        }
      }

      // You can show a toast/notification here
      alert(errorMessage)

      return throwError(() => new Error(errorMessage))
    }),
  )
}
