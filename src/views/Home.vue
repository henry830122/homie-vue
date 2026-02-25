<script setup>
import ImageCarousel from "../components/ImageCarousel.vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const modules = [Autoplay, Pagination, Navigation];

const heroBanners = [
  "/image/main-banner/main-banner01.jpg",
  "/image/main-banner/main-banner04.jpg",
  "/image/main-banner/main-banner05.jpg",
];

const productBanners = [
  "/image/banner/banner01.jpg",
  "/image/banner/banner02.jpg",
  "/image/banner/banner03.jpg",
];
</script>
<template>
    <div class="main-banner-wrap">
    <div class="main-banner">
        <ImageCarousel :images="heroBanners" :arrows="false" :dots="false" :autoplay="true" />
    </div>
    <div class="main-banner-content">
      <h1>HOMIE <br>Home Furnishing</h1>
      <p>Textured</p>
      <p>Quality</p>
      <p>Simple</p>
    </div>
  </div>
  <div class="index-banner">
    <div class="wrap">
      <h2 class="index-title">What's news?</h2>
      <div class="banner-layout">
        <div class="banner-item">
            <div class="banner-img">
                <ImageCarousel :images="productBanners" :arrows="true" :true="false" :autoplay="true" />
            </div>
        </div>
        <div class="banner-item">
          <div class="banner-content">
            <div class="product-date">AUG 07, 2019 / PRODUCTS</div>
            <div class="product-name">Foldy</div>
            <div class="product-author">by SFSO</div>
            <div class="product-content">
              w152 busby is an electronic lamp that provides intelligent
              universal power from three USB outlets, detecting charging
              requirements and managing them at their fastest rate, however
              many variable devices are plugged in. It provides up to 3 Amps
              of power - enough to charge the latest generation of laptop
              computers. It can be supplied either as a freestanding or
              wall-mountable lamp, or built-in to a surface. The w152
              illuminates and powers the office, the workshop, the library,
              the living room and the bedside table.
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="index-news">
    <div class="wrap">
      <h2 class="index-title">News</h2>
      <ul class="news-list">
        <li class="news-item">
          <a href="#" class="news-link"/>
            <div class="news-date">AUG 07, 2019</div>
            <div class="news-tittle">Apology for mail server failure</div>
        </li>
        <li class="news-item">
          <a href="#" class="news-link"/>
            <div class="news-date">AUG 07, 2019</div>
            <div class="news-tittle">Apology for mail server failure</div>
        </li>
        <li class="news-item">
          <a href="#" class="news-link">
            <div class="news-date">AUG 07, 2019</div>
            <div class="news-tittle">Apology for mail server failure</div>
          </a>
        </li>
      </ul>
      <button><a href="news.html">More</a></button>
    </div>
  </div>
  <div class="index-products">
    <div class="wrap">
      <h2 class="index-title">Products</h2>
      <div class="index-products-list">
        <div class="product-col wow fadeInLeft hover" data-wow-duration="1s" data-wow-delay="0.2s">
          <img src="/image/sofa06.jpg" alt="">
          <img src="/image/index-product01.jpg" alt="" />
        </div>
        <div class="product-col">
          <div class="product-row">
            <div class="product-col wow fadeInRight hover" data-wow-duration="1s" data-wow-delay="0.4s">
              <img src="/image/chair06.jpg" alt="">
              <img src="/image/index-product02.jpg" alt="" />
            </div>
            <div class="product-col wow fadeInRight hover" data-wow-duration="1s" data-wow-delay="0.6s">
              <img src="/image/desk06.jpg" alt="">
              <img src="/image/index-product03.jpg" alt="" />
              <div class="imgh"></div>
            </div>
          </div>
          <div class="product-row wow fadeInUp hover" data-wow-duration="1s" data-wow-delay="0.8s">
            <img src="/image/shelf07.jpg" alt="">
            <img src="/image/index-product04.jpg" alt="" />
            <div class="imgh"></div>
          </div>
        </div>
      </div>
      <button><a href="productlist.html">More</a></button>
    </div>
  </div>
  <div class="index-aboutus">
    <div class="wrap">
      <h2 class="index-title">About us</h2>
      <div class="aboutus-content">
        <div class="aboutus-imgs">
          <div class="aboutus-img wow fadeInUp" data-wow-duration="2s" data-wow-delay="0.5s">
            <img src="/image/index-aboutus01.jpg" alt="" />
          </div>
          <div class="aboutus-img wow fadeInUp" data-wow-duration="3s" data-wow-delay="1s">
            <img src="/image/index-aboutus02.jpg" alt="" />
          </div>
        </div>
        <div class="aboutus-item">
          <div class="aboutus-text">
            <p>We are not designers. We are makers and collaborators.</p>
            <p>
              Everything is handmade in our London workshop; our pieces are
              crafted to last forever.
            </p>
            <p>
              Together with designers and architects, we build prototype after
              prototype. We meddle, tweak, and debate. We test, rebuild, and
              test again. Relentless refinement until an original sketch
              evolves into the best piece of furniture it can possibly be.
            </p>
          </div>
          <button><a href="aboutus.html">More</a></button>
        </div>
      </div>
    </div>
  </div>
  <div class="index-joinus">
    <div class="wrap">
      <div class="joinus-content">
        <div class="joinus-title">
          <h2 class="index-title">Join us</h2>
          <div class="joinus-description">
            Sign up to receive inspiration, product updates, and special
            offers from our team.
          </div>
        </div>
        <div class="joinus-form">
          <input type="text" name="" id="" placeholder="Please enter your e-mail." />
          <button>Sign up</button>
        </div>
      </div>
    </div>
  </div>
  <div class="index-shop">
    <div class="wrap">
      <h2 class="index-title">Shop Info</h2>
      <div class="index-shop-items">
        <div class="index-shop-item wow fadeInLeft" data-wow-duration="1s" data-wow-delay="0.4s">
          <div class="shopinfo-subtitle">HOMIE</div>
          <div class="shop-name">Zongli</div>
          <div class="shop-img "><a href="shopinfo.html"><img src="/image/img_01.jpg" alt=""></a></div>
        </div>
        <div class="index-shop-item wow fadeInRight" data-wow-duration="1s" data-wow-delay="0.4s">
          <div class="shopinfo-subtitle">HOMIE</div>
          <div class="shop-name">Taoyuan</div>
          <div class="shop-img"><a href="shopinfo.html"><img src="/image/img_02.jpg" alt=""></a></div>
        </div>
      </div>
    </div>
  </div>
</template>