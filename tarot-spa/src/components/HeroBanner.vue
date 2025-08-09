<template>
  <section class="hero">
    <div class="hero-carousel">
      <div class="carousel-container">
        <div class="desktop-carousel" v-if="!isMobile">
          <div 
            v-for="(course, index) in courses" 
            :key="index"
            class="carousel-card"
            :class="{
              'active': index === currentSlide,
              'prev': index === getPrevIndex(),
              'next': index === getNextIndex(),
              'hidden': !isVisible(index)
            }"
            @click="goToSlide(index)"
          >
            <div class="tarot-card" :class="{ 'flipped': index === currentSlide }">
               Card Back 
              <div class="card-back">
                <div class="card-back-image">
                  <img src="/images/tarot-card-back.png" alt="Tarot Card Back" />
                  <div class="card-back-overlay">
                    <div class="center-mystical-symbol">
                      <CrystalBallIcon :size="48" color="#dfc072" />
                    </div>
                  </div>
                </div>
              </div>
              <div class="card-front">
                <div class="card-front-image">
                  <img src="/images/tarot-card-back.png" alt="Tarot Card Front" />
                  <div class="card-front-overlay">
                    <div class="card-header">
                      <h3>{{ course.title }}</h3>
                      <div class="price-tag">{{ course.price.toLocaleString() }} ₽</div>
                    </div>
                    
                    <div class="card-image">
                      <img :src="course.image" :alt="course.title" />
                      <div class="card-overlay">
                        <div class="card-symbol">
                          <BookIcon :size="32" color="#dfc072" />
                        </div>
                      </div>
                    </div>
                    
                    <div class="card-content">
                      <p class="card-description">{{ course.shortDescription }}</p>
                      <div class="card-details">
                        <span class="duration">{{ course.duration }}</span>
                        <span class="type">{{ course.level }}</span>
                      </div>
                    </div>
                    
                    <div class="card-footer">
                      <button class="select-reading-btn" @click.stop="selectCourse(course)">
                        Записаться на курс
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="mobile-carousel" v-if="isMobile">
          <div 
            class="carousel-slide" 
            v-for="(course, index) in courses" 
            :key="index"
            :class="{ active: currentSlide === index }"
          >
            <div class="tarot-card-mobile">
              <div class="card-header">
                <h3>{{ course.title }}</h3>
                <div class="price-tag">{{ course.price.toLocaleString() }} ₽</div>
              </div>
              
              <div class="card-image">
                <img :src="course.image" :alt="course.title" />
                <div class="card-overlay">
                  <div class="card-symbol">
                    <BookIcon :size="48" color="#dfc072" />
                  </div>
                </div>
              </div>
              
              <div class="card-content">
                <p class="card-description">{{ course.shortDescription }}</p>
                <div class="card-details">
                  <span class="duration">{{ course.duration }}</span>
                  <span class="type">{{ course.level }}</span>
                </div>
              </div>
              
              <div class="card-footer">
                <button class="select-reading-btn" @click="selectCourse(course)">
                  Записаться на курс
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="carousel-controls">
        <button 
          class="control-btn prev" 
          @click="prevSlide"
          aria-label="Предыдущий курс"
        >
          ‹
        </button>
        
        <div class="dots-container">
          <button 
            v-for="(course, index) in courses" 
            :key="index"
            @click="goToSlide(index)"
            :class="{ active: currentSlide === index }"
            class="dot"
            :aria-label="`Перейти к курсу ${course.title}`"
          ></button>
        </div>
        
        <button 
          class="control-btn next" 
          @click="nextSlide"
          aria-label="Следующий курс"
        >
          ›
        </button>
      </div>
    </div>
  </section>
</template>

<script>
import { coursesData } from '../data/courses.js'
import CrystalBallIcon from './icons/CrystalBallIcon.vue'
import BookIcon from './icons/BookIcon.vue'

export default {
  name: 'HeroBanner',
  components: {
    CrystalBallIcon,
    BookIcon
  },
  data() {
    return {
      currentSlide: 0,
      autoSlideInterval: null,
      isMobile: false,
      courses: coursesData.slice(0, 4) // Show first 4 courses
    }
  },
  mounted() {
    this.checkMobile()
    this.startAutoSlide()
    window.addEventListener('resize', this.checkMobile)
  },
  beforeUnmount() {
    this.stopAutoSlide()
    window.removeEventListener('resize', this.checkMobile)
  },
  methods: {
    checkMobile() {
      this.isMobile = window.innerWidth <= 768
    },
    goToSlide(index) {
      this.currentSlide = index
      this.resetAutoSlide()
    },
    nextSlide() {
      this.currentSlide = (this.currentSlide + 1) % this.courses.length
    },
    prevSlide() {
      this.currentSlide = this.currentSlide === 0 ? this.courses.length - 1 : this.currentSlide - 1
    },
    getPrevIndex() {
      return this.currentSlide === 0 ? this.courses.length - 1 : this.currentSlide - 1
    },
    getNextIndex() {
      return (this.currentSlide + 1) % this.courses.length
    },
    isVisible(index) {
      return index === this.currentSlide || index === this.getPrevIndex() || index === this.getNextIndex()
    },
    startAutoSlide() {
      this.autoSlideInterval = setInterval(() => {
        this.nextSlide()
      }, 6000)
    },
    stopAutoSlide() {
      if (this.autoSlideInterval) {
        clearInterval(this.autoSlideInterval)
      }
    },
    resetAutoSlide() {
      this.stopAutoSlide()
      this.startAutoSlide()
    },
    selectCourse(course) {
      this.$router.push(`/courses/${course.id}`)
    }
  }
}
</script>
