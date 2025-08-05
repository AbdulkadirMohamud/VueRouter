<template>
  <div>
    <h1>Product List</h1>
    <p>Here is the list of Products:</p>
    <div v-for="Product in Products">
      <router-link
        :to="{ name: 'productDetails', params: { productid: product.id } }"
      >
        router-link :to="/ `product/ ${product.id}`">
        {{ product.name }}</router-link
      >
    </div>

    <button @click="$router.go(-2)">Back</button>
    <button @click="$router.go(+1)">Back</button>
  </div>
</template>
<script setup>
const Products = [
  { id: 1, name: "Product 1" },
  { id: 2, name: "Product 2" },
  { id: 3, name: "Product 3" },
];
</script>
