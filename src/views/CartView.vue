<script setup>
import { useProductStore } from '@/stores/productStore';

const store = useProductStore();

const getProduct = (id) => {
  return store.products.find(p => p.id === id) || {};
}
</script>

<template>
  <div class="container my-5">
    <h2 class="text-light mb-4 fw-bold">
      <i class="bi bi-cart3 me-2"></i>Kosár tartalma
    </h2>
    <!-- Ha üres a kosár -->
    <div v-if="store.cart.length === 0" class="text-center py-5">
      <div class="alert alert-secondary d-inline-block shadow-sm">
        <h4 class="alert-heading">Üres a kosarad!</h4>
        <p class="mb-0">Nézz szét a termékeink között.</p>
      </div>
      <div class="mt-3">
        <router-link to="/products" class="btn btn-primary fw-bold px-4 py-2">
          Vásárlás folytatása
        </router-link>
      </div>
    </div>
    <!-- Ha van kosárba termék kosár tartalma táblázat -->
    <div v-else class="row g-4">
      
      <div class="col-lg-8">
        <div class="card card-midnight shadow border-0">
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table table-dark table-hover mb-0 align-middle">
                <thead class="bg-dark text-white-50">
                  <tr>
                    <th class="p-3">Termék</th>
                    <th class="p-3 text-center">Mennyiség</th>
                    <th class="p-3 text-end">Ár</th>
                    <th class="p-3"></th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="item in store.cart" :key="item.id">
                    <td class="p-3">
                      <div class="d-flex align-items-center">
                        <img 
                          :src="getProduct(item.id).image" 
                          :alt="getProduct(item.id).name" 
                          class="rounded me-3 border border-secondary"
                          style="width: 60px; height: 60px;"
                        >
                        <div>
                          <h6 class="mb-0 fw-bold text-light">{{ getProduct(item.id).name }}</h6>
                          <small class="text-white-50">{{ getProduct(item.id).price?.toLocaleString() }} Ft / db</small>
                        </div>
                      </div>
                    </td>

                    <td class="p-3">
                      <div class="d-flex justify-content-center align-items-center bg-dark rounded-pill p-1 mx-auto" style="width: fit-content;">
                        <!-- kivonás -->
                        <button 
                          @click="store.removeFromCart(item.id)" 
                          class="btn btn-sm btn-link text-danger text-decoration-none px-2"
                        >
                          <i class="bi bi-dash-lg"></i>
                        </button>
                        
                        <span class="fw-bold mx-2 text-info">{{ item.quantity }}</span>
                        <!-- hozzáadás -->
                        <button 
                          @click="store.addToCart(item.id)" 
                          class="btn btn-sm btn-link text-success text-decoration-none px-2"
                          :disabled="getProduct(item.id).stock === 0"
                        >
                          <i class="bi bi-plus-lg"></i>
                        </button>
                      </div>
                      <div class="text-center mt-1">
                        <small class="text-white-50">
                          Készleten: {{ getProduct(item.id).stock }}
                        </small>
                      </div>
                    </td>

                    <td class="p-3 text-end fw-bold text-info">
                      {{ (getProduct(item.id).price * item.quantity).toLocaleString() }} Ft
                    </td>
                    <!-- összes terméket kivesszük a kosárból -->
                    <td class="p-3 text-end">
                      <button 
                        @click="store.removeLineItem(item.id)" 
                        class="btn btn-outline-danger btn-sm border-0"
                        title="Törlés a kosárból"
                      >
                        <i class="bi bi-trash-fill"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- összesítő -->
      <div class="col-lg-4">
        <div class="card card-midnight shadow text-white p-4 sticky-top">
          <h4 class="card-title mb-4 border-bottom border-secondary pb-3">Összesítés</h4>
          
          <div class="d-flex justify-content-between mb-2">
            <span class="text-white-50">Tételek száma:</span>
            <span class="fw-bold">{{ store.cartItemCount }} db</span>
          </div>
          
          <div class="d-flex justify-content-between mb-4">
            <span class="fs-5 fw-bold">Végösszeg:</span>
            <span class="fs-4 fw-bold text-info">{{ store.priceSum.toLocaleString() }} Ft</span>
          </div>

          <button class="btn btn-primary w-100 fw-bold py-3 mb-3 shadow-sm scale-hover">
            <i class="bi bi-credit-card me-2"></i> Megrendelés
          </button>
          
          <button @click="store.emptyCart()" class="btn btn-outline-secondary w-100 btn-sm">
            Kosár ürítése
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>

.card-midnight {
  background-color: #334155;
  color: #fff;
}


.table-dark {
  background-color: #334155;
  --bs-table-bg: #334155;
  --bs-table-striped-bg: #2c3849;
  border-color: #475569;
}

.table-hover tbody tr:hover {
  background-color: rgba(255, 255, 255, 0.05);
}


.scale-hover {
  transition: transform 0.2s;
}
.scale-hover:hover {
  transform: scale(1.02);
}
</style>