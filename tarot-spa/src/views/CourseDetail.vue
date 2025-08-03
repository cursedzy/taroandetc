<template>
  <div class="course-detail-page">
    <div class="page-header">
      <div class="container">
        <nav class="breadcrumb">
          <router-link to="/">Главная</router-link>
          <span>/</span>
          <router-link to="/courses">Курсы</router-link>
          <span>/</span>
          <span>{{ course?.title }}</span>
        </nav>
      </div>
    </div>
    
    <div class="container" v-if="course">
      <div class="course-detail">
        <div class="detail-header">
          <div class="reading-image-large">
            <img :src="course.image" :alt="course.title" />
            <div class="price-badge">{{ course.price }} ₽</div>
          </div>
          <div class="reading-info">
            <h2>{{ course.title }}</h2>
            <p class="reading-type">{{ course.level }}</p>
            <p class="reading-duration">Продолжительность: {{ course.duration }}</p>
            <p class="reading-description">{{ course.fullDescription }}</p>
          </div>
        </div>
        
        <div class="detail-content">
          <div class="detail-section">
            <h3>Программа курса:</h3>
            <ul class="list-styled">
              <li v-for="item in course.program" :key="item">{{ item }}</li>
            </ul>
          </div>
          
          <div class="detail-section">
            <h3>Что вы получите:</h3>
            <ul class="list-styled">
              <li v-for="benefit in course.benefits" :key="benefit">{{ benefit }}</li>
            </ul>
          </div>
          
          <div class="detail-section">
            <h3>Для кого подходит:</h3>
            <ul class="list-styled">
              <li v-for="item in course.suitable" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>
        
        <div class="detail-footer">
          <button class="btn btn-primary btn-large" @click="enrollCourse">
            Записаться на курс за {{ course.price }} ₽
          </button>
        </div>
      </div>
    </div>
    
    <div class="container" v-else>
      <div class="not-found-content">
        <h2>Курс не найден</h2>
        <p>Запрашиваемый курс не существует.</p>
        <router-link to="/courses" class="btn btn-primary">Вернуться к курсам</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CourseDetailPage',
  props: {
    id: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      courses: [
        {
          id: '1',
          title: 'Базовый курс Таро',
          level: 'Начинающий',
          duration: '1 месяц',
          price: 15000,
          image: '/placeholder.svg?height=300&width=400',
          fullDescription: 'Идеальный курс для начинающих. Изучите основы Таро, значения карт и простые расклады. Этот курс даст вам прочную основу для дальнейшего изучения искусства Таро.',
          program: [
            'История и философия Таро',
            'Структура колоды: Старшие и Младшие Арканы',
            'Значения всех 78 карт',
            'Основные расклады',
            'Техники интерпретации',
            'Этика таролога',
            'Практические упражнения',
            'Итоговый экзамен'
          ],
          benefits: [
            'Сертификат об окончании курса',
            'Методические материалы',
            'Доступ к закрытой группе учеников',
            'Поддержка преподавателя',
            'Практические задания с проверкой'
          ],
          suitable: [
            'Полным новичкам в Таро',
            'Тем, кто хочет изучить основы',
            'Людям, интересующимся эзотерикой',
            'Желающим развить интуицию'
          ]
        }
      ]
    }
  },
  computed: {
    course() {
      return this.courses.find(course => course.id === this.id)
    }
  },
  methods: {
    enrollCourse() {
      alert(`Запись на курс: ${this.course.title}`)
    }
  }
}
</script>
