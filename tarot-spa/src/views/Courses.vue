<template>
  <div class="courses-page">
    <div class="page-header">
      <div class="container">
        <h1>Курсы Таро</h1>
        <p>Изучите искусство Таро с профессиональным наставником</p>
      </div>
    </div>
    
    <section class="section section-alt">
      <div class="container">
        <div class="grid grid-auto">
          <div 
            v-for="course in courses" 
            :key="course.id"
            class="card card-featured course-card"
            @click="goToCourse(course.id)"
          >
            <div class="card-header">
              <h3>{{ course.title }}</h3>
            </div>
            <div class="card-body">
              <div class="course-image">
                <img :src="course.image" :alt="course.title" />
              </div>
              <p>{{ course.description }}</p>
              
              <div class="course-features">
                <h5>Что включает:</h5>
                <ul class="list-styled">
                  <li v-for="item in course.features.slice(0, 4)" :key="item">{{ item }}</li>
                </ul>
              </div>
              
              <div class="course-details">
                <span class="price">{{ course.price }} ₽</span>
                <span class="duration">{{ course.duration }}</span>
              </div>
              
              <div class="card-actions">
                <button class="btn btn-primary btn-full" @click.stop="enrollCourse(course)">
                  Записаться на курс
                </button>
                <button class="btn btn-gold btn-full" @click.stop="goToCourse(course.id)">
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
export default {
  name: 'Courses',
  data() {
    return {
      courses: [
        {
          id: 1,
          title: 'Базовый курс Таро',
          description: 'Идеальный курс для начинающих. Изучите основы Таро, значения карт и простые расклады.',
          image: '/placeholder.svg?height=200&width=300',
          price: 15000,
          duration: '1 месяц',
          features: [
            '8 занятий по 2 часа',
            'Изучение всех 78 карт',
            'Практические упражнения',
            'Сертификат об окончании'
          ]
        },
        {
          id: 2,
          title: 'Продвинутый курс',
          description: 'Углубленное изучение Таро для тех, кто хочет стать профессиональным тарологом.',
          image: '/placeholder.svg?height=200&width=300',
          price: 25000,
          duration: '1.5 месяца',
          features: [
            '12 занятий по 2.5 часа',
            'Сложные расклады',
            'Психология консультирования',
            'Работа с клиентами'
          ]
        },
        {
          id: 3,
          title: 'Мастер-класс по раскладам',
          description: 'Интенсивный курс по изучению авторских и классических раскладов Таро.',
          image: '/placeholder.svg?height=200&width=300',
          price: 18000,
          duration: '3 недели',
          features: [
            '6 занятий по 3 часа',
            '20+ различных раскладов',
            'Авторские техники',
            'Практика с реальными вопросами'
          ]
        },
        {
          id: 4,
          title: 'Индивидуальное обучение',
          description: 'Персональные занятия с индивидуальной программой обучения под ваши цели.',
          image: '/placeholder.svg?height=200&width=300',
          price: 3000,
          duration: 'По договоренности',
          features: [
            'Гибкий график занятий',
            'Индивидуальная программа',
            'Личный подход',
            'Быстрый прогресс'
          ]
        }
      ]
    }
  },
  methods: {
    goToCourse(id) {
      this.$router.push(`/courses/${id}`)
    },
    enrollCourse(course) {
      window.open('https://t.me/taroandetc', '_blank')
    }
  }
}
</script>
