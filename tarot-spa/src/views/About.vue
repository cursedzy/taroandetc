<template>
  <div class="about-page">
    <div class="page-header">
      <div class="container">
        <h1>Обо мне</h1>
        <p>Узнайте больше о моем пути в мире Таро</p>
      </div>
    </div>
    
    <AboutSection />
    
    <section class="experience-section">
      <div class="container">
        <ContentBox title="Мой опыт и образование">
          <div class="experience-content">
            <div class="timeline">
              <div class="timeline-item">
                <h4>2014 - Начало пути</h4>
                <p>Первое знакомство с картами Таро и изучение основ</p>
              </div>
              <div class="timeline-item">
                <h4>2016 - Профессиональное обучение</h4>
                <p>Прохождение курсов у ведущих мастеров Таро</p>
              </div>
              <div class="timeline-item">
                <h4>2018 - Начало практики</h4>
                <p>Первые клиенты и развитие навыков консультирования</p>
              </div>
              <div class="timeline-item">
                <h4>2020 - Преподавательская деятельность</h4>
                <p>Создание собственных курсов и обучение учеников</p>
              </div>
              <div class="timeline-item">
                <h4>2024 - Настоящее время</h4>
                <p>Более 1000 консультаций и 200 выпускников курсов</p>
              </div>
            </div>
          </div>
        </ContentBox>
      </div>
    </section>
  </div>
</template>

<script>
import AboutSection from '../components/AboutSection.vue'
import ContentBox from '../components/ContentBox.vue'

export default {
  name: 'About',
  components: {
    AboutSection,
    ContentBox
  }
}
</script>
