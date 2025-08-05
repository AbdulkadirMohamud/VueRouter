<template>
  <div>
    <h1>Product Detail</h1>
    <div v-if="route.params.ProductId">
    <p>Product ID: {{ route.params.ProductId }}</p>
  </div>
  <div v-else>
  <p NO Product ID found </p>
  </div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-useRouter";
const route = useRoute();
console.log(route.params);
</script>
