<template>
  <div class="blog-post-page">
    <div class="container" v-if="post">
      <nav class="breadcrumb">
        <router-link to="/">Главная</router-link>
        <span>/</span>
        <router-link to="/blog">Блог</router-link>
        <span>/</span>
        <span>{{ post.title }}</span>
      </nav>
      
      <article class="blog-post">
        <header class="post-header">
          <div class="post-meta">
            <span class="post-date">{{ formatDate(post.date) }}</span>
            <span class="post-category">{{ post.category }}</span>
          </div>
          <h1>{{ post.title }}</h1>
          <div class="post-image">
            <img :src="post.image" :alt="post.title" />
          </div>
        </header>
        
        <div class="post-content" v-html="post.content"></div>
      </article>
    </div>
    
    <div class="container" v-else>
      <div class="not-found-content">
        <h2>Статья не найдена</h2>
        <p>Запрашиваемая статья не существует.</p>
        <router-link to="/blog" class="btn btn-primary">Вернуться к блогу</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BlogPostPage',
  props: {
    slug: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      posts: [
        {
          slug: 'chto-takoe-taro',
          title: 'Что такое Таро и как оно работает?',
          image: '/placeholder.svg?height=400&width=800',
          date: new Date('2024-01-15'),
          category: 'Основы',
          content: `
            <p>Таро — это древняя система гадания, которая использует колоду из 78 карт для получения инсайтов о прошлом, настоящем и будущем. Каждая карта имеет свой уникальный символизм и значение.</p>
            
            <h3>История Таро</h3>
            <p>Карты Таро появились в XV веке в Европе и изначально использовались для игры. Со временем они превратились в мощный инструмент для самопознания и предсказания будущего.</p>
            
            <h3>Структура колоды</h3>
            <p>Система Таро делится на Старшие Арканы (22 карты) и Младшие Арканы (56 карт). Старшие Арканы представляют важные жизненные уроки и духовные темы, в то время как Младшие Арканы отражают повседневные ситуации и эмоции.</p>
          `
        }
      ]
    }
  },
  computed: {
    post() {
      return this.posts.find(post => post.slug === this.slug)
    }
  },
  methods: {
    formatDate(date) {
      return date.toLocaleDateString('ru-RU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }
  }
}
</script>
