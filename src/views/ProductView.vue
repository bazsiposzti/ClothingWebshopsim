<script setup>
    import { useProductStore } from '@/stores/productStore';
    import ProductCard from '@/components/ProductCard.vue';

    const store = useProductStore()
</script>

<template>
    <div class="container my-5">
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">

            <div 
            v-for="p in store.products"
            :key="p.id"
            >
            <ProductCard :product="p"/>
            </div>
        </div>
    </div>
</template>