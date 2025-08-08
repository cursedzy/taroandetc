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
              <router-link to="/courses" class="btn btn-gold btn-full" style="margin-top: 1rem;">
                Посмотреть курсы
              </router-link>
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
    
    <AboutSection />
    <ContactsSection />
  </div>
</template>

<script>
import HeroBanner from '../components/HeroBanner.vue'
import AboutSection from '../components/AboutSection.vue'
import ContactsSection from '../components/ContactsSection.vue'

export default {
  name: 'HomePage',
  components: {
    HeroBanner,
    AboutSection,
    ContactsSection
  }
}
</script>
