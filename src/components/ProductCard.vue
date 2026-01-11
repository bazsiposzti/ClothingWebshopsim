<script setup>
import { ref } from "vue";
import { useProductStore } from "@/stores/productStore";

const toCartClicked = ref(false)

const handleAddToCart = () => {
  store.addToCart(props.product.id);
  toCartClicked.value = true;

  setTimeout(() => {
    toCartClicked.value = false
  }, 4000);
}

const props = defineProps(["product"]);
const store = useProductStore();
</script>

<template>
  <div class="card h-100 shadow text-center card-midnight">
    <div class="card-body d-flex flex-column">
      <h5 class="card-title text-light fw-bold">{{ product.name }}</h5>
      <img :src="product.image" class="card-img-top p-4" :alt="product.name" />

      <div class="mt-auto">
        <p class="card-text fw-bold text-info">
          {{ product.price.toLocaleString() }} Ft
        </p>
        <p class="text-white-50 small">Készleten: {{ product.stock }} db</p>

        <p v-if="toCartClicked" class="alert alert-success p-1 mb-2 small fw-bold animate-fade">
        Sikeresen a kosárba került!
        </p>

        <button
          @click="handleAddToCart"
          class="btn w-100 fw-bold"
          :class="product.stock > 0 ? 'btn-primary' : 'btn-secondary'"
          :disabled="product.stock === 0"
        >
          {{ product.stock > 0 ? "Kosárba" : "Elfogyott" }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-midnight {
  background-color: #334155;
  transition: transform 0.3s ease;
  
  
}

.card-midnight:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.5) !important;
  border: 1px solid white !important;
}

.animate-fade {
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

</style>
