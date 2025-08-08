<template>
  <div class="about-page">
    <div class="page-header">
      <div class="container">
        <h1>Обо мне</h1>
        <p>{{ aboutInfo.platform }} - {{ aboutInfo.description.split('.')[0] }}</p>
      </div>
    </div>
    
    <section class="section">
      <div class="container">
        <div class="about-content">
          <div class="about-image">
            <img src="./assets/placeholder.svg?height=300&width=300" alt="Аида - создатель TAROT&etc" />
          </div>
          <div class="about-text">
            <h2>{{ aboutInfo.name }}</h2>
            <p>{{ aboutInfo.description }}</p>
            <p>{{ aboutInfo.approach }}</p>
            <div class="credentials">
              <div class="credential">
                <h4>Опыт</h4>
                <span>{{ aboutInfo.experience }}</span>
              </div>
              <div class="credential">
                <h4>Раскладов</h4>
                <span>{{ aboutInfo.readings }}</span>
              </div>
              <div class="credential">
                <h4>Клиентов</h4>
                <span>{{ aboutInfo.clients.split(' ')[1] }}+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <section class="experience-section">
      <div class="container">
        <ContentBox title="Мой путь и философия">
          <div class="philosophy-content">
            <div v-for="paragraph in aboutInfo.background.split('\n\n')" :key="paragraph" class="philosophy-paragraph">
              <p>{{ paragraph }}</p>
            </div>
            <h4>Мой подход к Таро: Рациональность, Энергии и Правда</h4>
            <div v-for="paragraph in aboutInfo.philosophy.split('\n\n')" :key="paragraph" class="philosophy-paragraph">
              <p>{{ paragraph }}</p>
            </div>
          </div>
        </ContentBox>
      </div>
    </section>
  </div>
</template>

<script>
import { aboutData } from '../data/about.js'
import ContentBox from '../components/ContentBox.vue'

export default {
  name: 'AboutPage',
  components: {
    ContentBox
  },
  data() {
    return {
      aboutInfo: aboutData
    }
  }
}
</script>
