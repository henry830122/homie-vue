<template>
  <div class="carousel-wrap">
    <Swiper
      :modules="modules"
      :loop="true"
      :autoplay="autoplay ? { delay: autoplayDelay, disableOnInteraction: false } : false"
      :pagination="dots ? { clickable: true } : false"
      :navigation="arrows"
      class="carousel"
    >
      <SwiperSlide v-for="src in images" :key="src">
        <div class="carousel-slide">
          <img :src="src" alt="" />
        </div>
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const props = defineProps({
  images: { type: Array, required: true },
  autoplay: { type: Boolean, default: true },
  autoplayDelay: { type: Number, default: 3000 },
  dots: { type: Boolean, default: true },
  arrows: { type: Boolean, default: false },
});

const modules = [Autoplay, Pagination, Navigation];
</script>

<style scoped>
.carousel-slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>