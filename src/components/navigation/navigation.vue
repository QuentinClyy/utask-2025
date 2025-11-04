<template>
  <header class="nav">
    <div class="nav-inner">
      <button v-if="user" class="btn logout" @click="handleLogout">Logout</button>

      <button v-else class="btn login" @click="openLoginModal">Login</button>
    </div>

    <div v-if="showModal" class="modal">
      <div class="overlay" @click="closeModal"></div>
      <div class="dialog">
        <h2>Login</h2>
        <form @submit.prevent="submitLogin">
          <label>
            Username :
            <input v-model.trim="username" placeholder="ex: SamuelCutter1995" />
          </label>

          <p v-if="error" class="error">{{ error }}</p>

          <button type="submit" class="btn login full">Login</button>
        </form>
        <button class="close" @click="closeModal">Close</button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useAuth } from './navigation.js'

const { user, login, logout } = useAuth()

const showModal = ref(false)
const username = ref('')
const error = ref('')

function openLoginModal() {
  showModal.value = true
  username.value = ''
  error.value = ''
}

function closeModal() {
  showModal.value = false
}

function submitLogin() {
  if (!username.value) {
    error.value = 'Username is required'
    return
  }
  login(username.value)
  closeModal()
}

function handleLogout() {
  logout()
}
</script>
<style scoped>
.nav {
  position: sticky;
  top: 0;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 1rem;
}

.btn {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 8px 14px;
  cursor: pointer;
  transition: background 0.2s;
}
.btn.login {
  background: #4f46e5;
  color: #fff;
  border-color: #4f46e5;
}
.btn.login:hover {
  background: #4338ca;
}
.btn.logout:hover {
  background: #f3f4f6;
}
.btn.full {
  width: 100%;
}

.modal {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
}
.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
}
.dialog {
  position: relative;
  background: #fff;
  padding: 20px;
  border-radius: 10px;
  z-index: 10;
  width: 90%;
  max-width: 400px;
  display: grid;
  gap: 12px;
}
label {
  display: grid;
  gap: 4px;
}
input {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 8px;
}
input:focus {
  border-color: #4f46e5;
  outline: none;
  box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.15);
}
.error {
  color: #dc2626;
  font-size: 14px;
}
.close {
  justify-self: end;
  border: none;
  background: transparent;
  color: #6b7280;
  cursor: pointer;
}
.close:hover {
  color: #111827;
}
</style>
