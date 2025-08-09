<template>
  <div class="home">
    <HeroBanner />
    
    <section class="section section-alt">
      <div class="container">
        <h2>Мои услуги</h2>
        <div class="grid grid-auto">
          <div class="card card-featured">
            <div class="card-header">
              <h3>Персональные консультации</h3>
            </div>
            <div class="card-body">
              <p>Индивидуальные консультации по картам Таро для решения ваших вопросов о любви, карьере, здоровье и духовном развитии.</p>
              <ul class="list-styled">
                <li>Расклад на любовь и отношения</li>
                <li>Карьерный расклад</li>
                <li>Расклад на год</li>
                <li>Духовный путь</li>
                <li>Расклад на здоровье</li>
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
                <li>Индивидуальные лекции</li>
                <li>Курс для друзей</li>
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
                <li>Гибкий график</li>
                <li>Индивидуальный подход</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <AboutSection />
  </div>
</template>

<script>
import HeroBanner from '../components/HeroBanner.vue'
import AboutSection from '../components/AboutSection.vue'

export default {
  name: 'HomePage',
  components: {
    HeroBanner,
    AboutSection
  }
}
</script>
