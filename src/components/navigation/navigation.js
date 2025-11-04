import { ref, computed } from 'vue'

const USER_KEY = 'utask_current_user'
const _user = ref(null)

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(USER_KEY)
    if (raw) _user.value = JSON.parse(raw)
  } catch {
    //leave empty
  }
}

loadFromStorage()

function login(username) {
  const u = { username }
  localStorage.setItem(USER_KEY, JSON.stringify(u))
  _user.value = u
}

function logout() {
  localStorage.removeItem(USER_KEY)
  _user.value = null
}

export function useAuth() {
  return {
    user: computed(() => _user.value),
    login,
    logout,
  }
}
