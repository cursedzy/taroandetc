<template>
  <div class="home">
    <HeroBanner @reading-selected="handleReadingSelection" />
    
    <section class="section section-alt">
      <div class="container">
        <h2>Мои услуги</h2>
        <div class="grid grid-auto">
          <div class="card card-featured">
            <div class="card-header">
              <h3>Персональные расклады</h3>
            </div>
            <div class="card-body">
              <p>Индивидуальные консультации по картам Таро для решения ваших вопросов о любви, карьере, здоровье и духовном развитии.</p>
              <ul class="list-styled">
                <li>Расклад на любовь и отношения</li>
                <li>Карьерный расклад</li>
                <li>Расклад на год</li>
              </ul>
            </div>
          </div>
          
          <div class="card card-featured">
            <div class="card-header">
              <h3>Обучение Таро</h3>
            </div>
            <div class="card-body">
              <p>Комплексные курсы изучения Таро от базового до продвинутого уровня. Научитесь читать карты и помогать другим.</p>
              <ul class="list-styled">
                <li>Базовый курс Таро</li>
                <li>Продвинутые техники</li>
                <li>Практические занятия</li>
              </ul>
            </div>
          </div>
          
          <div class="card card-featured">
            <div class="card-header">
              <h3>Онлайн консультации</h3>
            </div>
            <div class="card-body">
              <p>Удобные онлайн-сессии через видеосвязь. Получите профессиональную консультацию, не выходя из дома.</p>
              <ul class="list-styled">
                <li>Видео-консультации</li>
                <li>Аудио-сессии</li>
                <li>Письменные расклады</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <section class="section">
      <div class="container">
        <h2>Статьи и материалы</h2>
        <div class="grid grid-2" style="max-width: 800px; margin: 0 auto;">
          <ArticleBox 
            title="Что такое Таро и как оно работает?"
            excerpt="Узнайте об истории и принципах работы карт Таро, их символизме и способах интерпретации."
          >
            <p>Таро — это древняя система гадания, которая использует колоду из 78 карт для получения инсайтов о прошлом, настоящем и будущем. Каждая карта имеет свой уникальный символизм и значение.</p>
            <p>Система Таро делится на Старшие Арканы (22 карты) и Младшие Арканы (56 карт). Старшие Арканы представляют важные жизненные уроки и духовные темы, в то время как Младшие Арканы отражают повседневные ситуации и эмоции.</p>
          </ArticleBox>
          
          <ArticleBox 
            title="Как подготовиться к сеансу Таро"
            excerpt="Практические советы для получения максимальной пользы от консультации таролога."
          >
            <p>Подготовка к сеансу Таро поможет вам получить более точные и полезные ответы. Важно сформулировать четкие вопросы и настроиться на открытое восприятие информации.</p>
            <p>Рекомендуется избегать вопросов типа "да/нет" и вместо этого задавать открытые вопросы, которые помогут понять ситуацию глубже и найти пути решения проблем.</p>
          </ArticleBox>
        </div>
      </div>
    </section>
    
    <AboutSection />
    <ContactsSection />
  </div>
</template>

<script>
import HeroBanner from '../components/HeroBanner.vue'
import ArticleBox from '../components/ArticleBox.vue'
import AboutSection from '../components/AboutSection.vue'
import ContactsSection from '../components/ContactsSection.vue'

export default {
  name: 'Home',
  components: {
    HeroBanner,
    ArticleBox,
    AboutSection,
    ContactsSection
  },
  methods: {
    handleReadingSelection(reading) {
      console.log('Selected reading from hero:', reading)
      this.$router.push(`/readings#reading-${reading.id}`)
    }
  }
}
</script>
