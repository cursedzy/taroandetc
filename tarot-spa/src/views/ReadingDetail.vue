<template>
  <div class="reading-detail-page">
    <div class="page-header">
      <div class="container">
        <nav class="breadcrumb">
          <router-link to="/">Главная</router-link>
          <span>/</span>
          <router-link to="/readings">Расклады</router-link>
          <span>/</span>
          <span>{{ reading?.title }}</span>
        </nav>
      </div>
    </div>
    
    <div class="container" v-if="reading">
      <ReadingDetailComponent 
        :reading="reading" 
        @order-reading="handleOrderReading"
      />
    </div>
    
    <div class="container" v-else>
      <div class="not-found-content">
        <h2>Расклад не найден</h2>
        <p>Запрашиваемый расклад не существует.</p>
        <router-link to="/readings" class="btn btn-primary">Вернуться к раскладам</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import ReadingDetailComponent from '../components/ReadingDetail.vue'
import { getReadingById } from '../data/readings.js'

export default {
  name: 'ReadingDetailPage',
  components: {
    ReadingDetailComponent
  },
  props: {
    id: {
      type: String,
      required: true
    }
  },
  computed: {
    reading() {
      return getReadingById(this.id)
    }
  },
  methods: {
    handleOrderReading(reading) {
      alert(`Заказ расклада: ${reading.title}`)
    }
  },
  watch: {
    reading: {
      immediate: true,
      handler(newReading) {
        if (newReading) {
          document.title = `${newReading.title} - Таро Spirit`
        }
      }
    }
  }
}
</script>
