<template>
  <div class="hero-container d-flex align-items-center justify-content-center text-center text-light">
    <div class="content">
      
      <h1 class="display-3 fw-bold mb-3 animate-down">
        Üdvözöllek a webshopban!
      </h1>
      
      <p class="fs-3 fw-light text-white-50 animate-up">
        Vásárolj ruhákat!
      </p>

      <router-link to="/products" class="btn btn-outline-light btn-lg mt-4 animate-up action-btn">
        Irány a vásárlás
      </router-link>

    </div>
  </div>
</template>

<style scoped>
.hero-container {
  background: linear-gradient(135deg, #002366 0%, #0f172a 100%);
  
  min-height: 90vh; 
}


.animate-down {
  animation: fadeInDown 1s ease-out;
}

.animate-up {
  animation: fadeInUp 1s ease-out 0.5s backwards; 
}

.action-btn {
  transition: all 0.3s ease;
}
.action-btn:hover {
  background-color: white;
  color: #002366;
  transform: translateY(-3px);
}

@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>