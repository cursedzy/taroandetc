<template>
  <section class="section">
    <div class="container">
      <h2>Контакты</h2>
      <div class="grid grid-2">
        <div class="contact-info">
          <div class="contact-item">
            <h4>Телефон</h4>
            <p>+7 (999) 123-45-67</p>
          </div>
          <div class="contact-item">
            <h4>Email</h4>
            <p>info@tarot-spirit.ru</p>
          </div>
          <div class="contact-item">
            <h4>Telegram</h4>
            <a href="https://t.me/taroandetc" target="_blank" class="telegram-link">
              @taroandetc
            </a>
          </div>
          <div class="contact-item">
            <h4>Социальные сети</h4>
            <div class="social-links">
              <a href="https://t.me/taroandetc" target="_blank" class="social-link">Telegram</a>
              <a href="#" class="social-link">Instagram</a>
              <a href="#" class="social-link">VK</a>
            </div>
          </div>
        </div>
        
        <form class="contact-form" @submit.prevent="submitForm">
          <h3>Записаться на консультацию</h3>
          <div class="form-group">
            <input 
              type="text" 
              v-model="form.name" 
              placeholder="Ваше имя" 
              required
              class="form-input"
            >
          </div>
          <div class="form-group">
            <input 
              type="email" 
              v-model="form.email" 
              placeholder="Email" 
              required
              class="form-input"
            >
          </div>
          <div class="form-group">
            <input 
              type="tel" 
              v-model="form.phone" 
              placeholder="Телефон" 
              required
              class="form-input"
            >
          </div>
          <div class="form-group">
            <textarea 
              v-model="form.message" 
              placeholder="Сообщение" 
              rows="4"
              class="form-input form-textarea"
            ></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-full">Отправить</button>
        </form>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ContactsSection',
  data() {
    return {
      form: {
        name: '',
        email: '',
        phone: '',
        message: ''
      }
    }
  },
  methods: {
    submitForm() {
      // Redirect to Telegram instead of form submission
      const message = `Здравствуйте! Меня зовут ${this.form.name}. ${this.form.message || 'Хочу записаться на консультацию.'}`
      const encodedMessage = encodeURIComponent(message)
      window.open(`https://t.me/taroandetc?text=${encodedMessage}`, '_blank')
      this.resetForm()
    },
    resetForm() {
      this.form = {
        name: '',
        email: '',
        phone: '',
        message: ''
      }
    }
  }
}
</script>
