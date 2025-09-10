<template>
  <form @submit.prevent="handleLogin">
    <div class="input-container">
      <input v-model="username" placeholder="Username" />
      <input v-model="password" type="password" placeholder="Password" />
      <button type="submit">Login</button>
    </div>

    <p v-if="error">{{ error }}</p>
  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";

const username = ref("");
const password = ref("");
const error = ref("");

function handleLogin() {
  if (!username.value || !password.value) {
    error.value = "Username and password required!";
  } else {
    error.value = "";
  }
}
</script>


<style>

.input-container {
  display: flex;
  flex-direction: column;
  gap: 1em;
}

.input-container input {
  padding: 0.5em;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  margin: auto;
  padding: 0.5em;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #369b6f;
}

</style>
