<template>
  <div class="readings-page">
    <div class="page-header">
      <div class="container">
        <h1>Расклады Таро</h1>
        <p>Выберите подходящий расклад для ваших вопросов</p>
      </div>
    </div>
    
    <section class="section section-alt">
      <div class="container">
        <div class="grid grid-auto">
          <div 
            v-for="reading in readings" 
            :key="reading.id"
            class="card card-featured reading-card"
            @click="goToReading(reading.id)"
          >
            <div class="card-header">
              <h3>{{ reading.title }}</h3>
            </div>
            <div class="card-body">
              <div class="reading-image">
                <img :src="reading.image" :alt="reading.title" />
              </div>
              <p>{{ reading.shortDescription }}</p>
              
              <div class="reading-features">
                <h5>Что включает:</h5>
                <ul class="list-styled">
                  <li v-for="item in reading.includes.slice(0, 3)" :key="item">{{ item }}</li>
                </ul>
              </div>
              
              <div class="reading-details">
                <span class="price">{{ reading.price }} ₽</span>
                <span class="duration">{{ reading.duration }}</span>
              </div>
              
              <div class="card-actions">
                <button class="btn btn-primary btn-full" @click.stop="orderReading(reading)">
                  Заказать расклад
                </button>
                <button class="btn btn-gold btn-full" @click.stop="goToReading(reading.id)">
                  Подробнее
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { readingsData } from '../data/readings.js'

export default {
  name: 'Readings',
  data() {
    return {
      readings: readingsData
    }
  },
  methods: {
    goToReading(id) {
      this.$router.push(`/readings/${id}`)
    },
    orderReading(reading) {
      window.open('https://t.me/taroandetc', '_blank')
    }
  }
}
</script>
