<template>
  <div class="reading-detail" v-if="reading">
    <div class="detail-header">
      <div class="reading-image-large">
        <img :src="reading.image" :alt="reading.title" />
        <div class="price-badge">{{ reading.price }} ₽</div>
      </div>
      <div class="reading-info">
        <h2>{{ reading.title }}</h2>
        <p class="reading-type">{{ reading.type }}</p>
        <p class="reading-duration">Продолжительность: {{ reading.duration }}</p>
        <p class="reading-description">{{ reading.fullDescription }}</p>
      </div>
    </div>
    
    <div class="detail-content">
      <div class="detail-section">
        <h3>Что включает расклад:</h3>
        <ul class="list-styled">
          <li v-for="item in reading.includes" :key="item">{{ item }}</li>
        </ul>
      </div>
      
      <div class="detail-section">
        <h3>Процесс консультации:</h3>
        <ol class="list-numbered">
          <li v-for="step in reading.process" :key="step">{{ step }}</li>
        </ol>
      </div>
      
      <div class="detail-section">
        <h3>Подходит для:</h3>
        <ul class="list-styled">
          <li v-for="item in reading.suitable" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>
    
    <div class="detail-footer">
      <button class="btn btn-primary btn-large" @click="orderReading">
        Заказать расклад за {{ reading.price }} ₽
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ReadingDetail',
  props: {
    reading: {
      type: Object,
      required: true
    }
  },
  methods: {
    orderReading() {
      const message = `Здравствуйте! Хочу заказать расклад "${this.reading.title}" за ${this.reading.price} ₽`
      const encodedMessage = encodeURIComponent(message)
      window.open(`https://t.me/taroandetc?text=${encodedMessage}`, '_blank')
    }
  }
}
</script>
