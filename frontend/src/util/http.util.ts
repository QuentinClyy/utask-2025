import AuthService from '../services/auth.service'
import { userEvent } from '../events/user.event'

interface fetchOptions {
  headers?: any
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  body?: any
}

const tokenKey: string = 'UTASK_SESSION_TOKEN'
const currentUserKey: string = 'UTASK_CURRENT_USER'
const authService = new AuthService()

export async function authFetch(url: string, options: fetchOptions = {}) {
  const token = localStorage.getItem(tokenKey)

  const headers = {
    ...options.headers,
    Authorization: token,
  }

  const response = await fetch(url, { ...options, headers })

  if (response.status === 401) {
    localStorage.removeItem(tokenKey)
    localStorage.removeItem(currentUserKey)
    userEvent.dispatchEvent(
      new CustomEvent('user-state', { detail: authService.getCurrentUser() }),
    )
  }

  return response
}
