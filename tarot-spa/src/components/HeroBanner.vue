<template>
  <section class="hero">
    <div class="hero-carousel">
      <div class="carousel-container">
        <!-- Desktop 3-card layout -->
        <div class="desktop-carousel" v-if="!isMobile">
          <div 
            v-for="(reading, index) in readings" 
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
              <!-- Card Back -->
              <div class="card-back">
                <div class="card-back-design">
                  <div class="mystical-pattern">
                    <div class="center-symbol">🔮</div>
                    <div class="corner-ornament top-left">✦</div>
                    <div class="corner-ornament top-right">✦</div>
                    <div class="corner-ornament bottom-left">✦</div>
                    <div class="corner-ornament bottom-right">✦</div>
                  </div>
                </div>
              </div>
              
              <!-- Card Front -->
              <div class="card-front">
                <div class="card-header">
                  <h3>{{ reading.title }}</h3>
                  <div class="price-tag">{{ reading.price }} ₽</div>
                </div>
                
                <div class="card-image">
                  <img :src="reading.image" :alt="reading.title" />
                  <div class="card-overlay">
                    <div class="card-symbol">🔮</div>
                  </div>
                </div>
                
                <div class="card-content">
                  <p class="card-description">{{ reading.shortDescription }}</p>
                  <div class="card-details">
                    <span class="duration">{{ reading.duration }}</span>
                    <span class="type">{{ reading.type }}</span>
                  </div>
                </div>
                
                <div class="card-footer">
                  <button class="select-reading-btn" @click.stop="selectReading(reading)">
                    Выбрать расклад
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Mobile single card layout -->
        <div class="mobile-carousel" v-else>
          <div 
            class="carousel-slide" 
            v-for="(reading, index) in readings" 
            :key="index"
            :class="{ active: currentSlide === index }"
          >
            <div class="tarot-card-mobile">
              <div class="card-header">
                <h3>{{ reading.title }}</h3>
                <div class="price-tag">{{ reading.price }} ₽</div>
              </div>
              
              <div class="card-image">
                <img :src="reading.image" :alt="reading.title" />
                <div class="card-overlay">
                  <div class="card-symbol">🔮</div>
                </div>
              </div>
              
              <div class="card-content">
                <p class="card-description">{{ reading.shortDescription }}</p>
                <div class="card-details">
                  <span class="duration">{{ reading.duration }}</span>
                  <span class="type">{{ reading.type }}</span>
                </div>
              </div>
              
              <div class="card-footer">
                <button class="select-reading-btn" @click="selectReading(reading)">
                  Выбрать расклад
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
          aria-label="Предыдущий расклад"
        >
          ‹
        </button>
        
        <div class="dots-container">
          <button 
            v-for="(reading, index) in readings" 
            :key="index"
            @click="goToSlide(index)"
            :class="{ active: currentSlide === index }"
            class="dot"
            :aria-label="`Перейти к раскладу ${reading.title}`"
          ></button>
        </div>
        
        <button 
          class="control-btn next" 
          @click="nextSlide"
          aria-label="Следующий расклад"
        >
          ›
        </button>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HeroBanner',
  data() {
    return {
      currentSlide: 0,
      autoSlideInterval: null,
      isMobile: false,
      readings: [
        {
          id: 1,
          title: 'Расклад на Любовь',
          shortDescription: 'Узнайте о ваших отношениях, совместимости с партнером и перспективах развития романа',
          image: '/placeholder.svg?height=300&width=200',
          price: 3000,
          duration: '45 мин',
          type: 'Отношения'
        },
        {
          id: 2,
          title: 'Карьерный Расклад',
          shortDescription: 'Получите ответы о профессиональном развитии, смене работы и финансовых перспективах',
          image: '/placeholder.svg?height=300&width=200',
          price: 2500,
          duration: '40 мин',
          type: 'Карьера'
        },
        {
          id: 3,
          title: 'Расклад на Год',
          shortDescription: 'Подробный прогноз на весь год по всем сферам жизни с рекомендациями по месяцам',
          image: '/placeholder.svg?height=300&width=200',
          price: 5000,
          duration: '90 мин',
          type: 'Прогноз'
        },
        {
          id: 4,
          title: 'Духовный Путь',
          shortDescription: 'Исследование духовного развития, кармических задач и предназначения души',
          image: '/placeholder.svg?height=300&width=200',
          price: 3500,
          duration: '60 мин',
          type: 'Духовность'
        },
        {
          id: 5,
          title: 'Расклад на Здоровье',
          shortDescription: 'Анализ энергетического состояния и рекомендации по улучшению физического здоровья',
          image: '/placeholder.svg?height=300&width=200',
          price: 2800,
          duration: '45 мин',
          type: 'Здоровье'
        }
      ]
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
      this.currentSlide = (this.currentSlide + 1) % this.readings.length
    },
    prevSlide() {
      this.currentSlide = this.currentSlide === 0 ? this.readings.length - 1 : this.currentSlide - 1
    },
    getPrevIndex() {
      return this.currentSlide === 0 ? this.readings.length - 1 : this.currentSlide - 1
    },
    getNextIndex() {
      return (this.currentSlide + 1) % this.readings.length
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
    selectReading(reading) {
      this.$router.push(`/readings/${reading.id}`)
    }
  }
}
</script>
