<script setup>
import { useProductStore } from "@/stores/productStore";

const store = useProductStore();
</script>

<template>
  <nav class="navbar navbar-expand-lg bg-custom-blue py-3 shadow-sm sticky-top">
    <div class="container">
      <router-link to="/" class="navbar-brand text-light">
        <h3 class="fw-bold mb-0">RuhaWebshop</h3>
      </router-link>

      <button
        class="navbar-toggler bg-white"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse px-3" id="navbarSupportedContent">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0 gap-3 align-items-center">
          <li class="nav-item">
            <router-link to="/" class="nav-link text-light px-3">
              Kezdőlap
            </router-link>
          </li>

          <li class="nav-item">
            <router-link to="/products" class="nav-link text-light px-3">
              Termékek
            </router-link>
          </li>

          <li class="nav-item">
            <router-link
              to="/cart"
              class="nav-link text-light px-3 position-relative"
            >
              Kosár
              <span
                v-if="store.cartItemCount > 0"
                class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              >
                {{ store.cartItemCount }}
              </span>
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.bg-custom-blue {
  background-color: #002366 !important;
}

.nav-link {
  border-top: 2px solid transparent;
  border-bottom: 2px solid transparent;
  transition: all 0.3s ease;
  font-weight: 500;
}

.nav-link:hover {
  transform: scale(1.1);
  border-top: 1px solid white;
  border-bottom: 1px solid white;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
}

.nav-link.router-link-exact-active {
  border-top: 1px solid white;
  border-bottom: 1px solid white;
  font-weight: bold;
}
</style>
