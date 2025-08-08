<template>
  <div class="blog-page">
    <div class="page-header">
      <div class="container">
        <h1>Блог</h1>
        <p>Статьи и материалы о Таро</p>
      </div>
    </div>
    
    <section class="blog-section">
      <div class="container">
        <div class="blog-grid">
          <article 
            v-for="post in blogPosts" 
            :key="post.id"
            class="blog-card"
            @click="goToPost(post.slug)"
          >
            <div class="blog-image">
              <img :src="post.image" :alt="post.title" />
            </div>
            <div class="blog-content">
              <div class="blog-meta">
                <span class="blog-date">{{ formatDate(post.date) }}</span>
                <span class="blog-category">{{ post.category }}</span>
              </div>
              <h3>{{ post.title }}</h3>
              <p>{{ post.excerpt }}</p>
              <div class="read-more">Читать далее →</div>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'BlogPage',
  data() {
    return {
      blogPosts: [
        {
          id: 1,
          title: 'Что такое Таро и как оно работает?',
          slug: 'chto-takoe-taro',
          excerpt: 'Узнайте об истории и принципах работы карт Таро, их символизме и способах интерпретации.',
          image: '/placeholder.svg?height=200&width=300',
          date: new Date('2024-01-15'),
          category: 'Основы'
        },
        {
          id: 2,
          title: 'Как подготовиться к сеансу Таро',
          slug: 'podgotovka-k-seansu',
          excerpt: 'Практические советы для получения максимальной пользы от консультации таролога.',
          image: '/placeholder.svg?height=200&width=300',
          date: new Date('2024-01-10'),
          category: 'Советы'
        }
      ]
    }
  },
  methods: {
    goToPost(slug) {
      this.$router.push(`/blog/${slug}`)
    },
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
