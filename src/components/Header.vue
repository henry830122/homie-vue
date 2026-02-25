<template>
  <header>
    <div class="wrap">
      <div class="index-header">
        <div class="index-logo">
          <RouterLink to="/"><img src="/image/LOGO.png" alt="LOGO" /></RouterLink>
        </div>

        <div class="navbar">
          <ul :class="['menu', { 'menu-show': isOpen }]">
            <li :class="{ active: isActive('/news') }"><RouterLink to="/news">News</RouterLink></li>
            <li :class="{ active: isActive('/products') }"><RouterLink to="/products">Products</RouterLink></li>
            <li :class="{ active: isActive('/about') }"><RouterLink to="/about">About us</RouterLink></li>
            <li :class="{ active: isActive('/contact') }"><RouterLink to="/contact">Contact us</RouterLink></li>
            <li :class="{ active: isActive('/shop') }"><RouterLink to="/shop">Shop Info</RouterLink></li>
          </ul>
        </div>

        <div class="burger" :class="{ rotate: isOpen }" @click="isOpen = !isOpen">
          <span class="bar1" id="bar"></span>
          <span class="bar2" id="bar"></span>
          <span class="bar3" id="bar"></span>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";

const isOpen = ref(false);
const route = useRoute();

const isActive = (path) => route.path.startsWith(path);
</script>