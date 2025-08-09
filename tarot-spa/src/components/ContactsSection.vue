<template>
  <section class="section">
    <div class="container">
      <h2>Контакты</h2>
      <div class="grid grid-2">
        <div class="contact-info">
          <div class="contact-item">
            <h4>Телефон</h4>
            <p>{{ contactInfo.phone }}</p>
          </div>
          <div class="contact-item">
            <h4>Email</h4>
            <p>{{ contactInfo.email }}</p>
          </div>
          <div class="contact-item">
            <h4>Telegram</h4>
            <a :href="contactInfo.telegramUrl" target="_blank" class="telegram-link">
              {{ contactInfo.telegram }}
            </a>
          </div>
          <div class="contact-item">
            <h4>Режим работы</h4>
            <p>{{ contactInfo.workingHours }}</p>
          </div>
          <div class="contact-item">
            <h4>Время ответа</h4>
            <p>{{ contactInfo.responseTime }}</p>
          </div>
          <div class="contact-item">
            <h4>Форматы консультаций</h4>
            <ul class="consultation-types">
              <li v-for="type in contactInfo.consultationTypes" :key="type">{{ type }}</li>
            </ul>
          </div>
        </div>
        
        <div class="contact-form">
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
          <button 
            type="button" 
            class="btn btn-primary btn-full" 
            @click="submitForm"
            :disabled="isLoading"
          >
            {{ isLoading ? 'Отправка...' : 'Отправить' }}
          </button>
          
          <div v-if="submitMessage" class="submit-message" :class="{ 'success': submitSuccess, 'error': !submitSuccess }">
            {{ submitMessage }}
          </div>
        </div>
      </div>
    </div>
    
    <LoaderComponent :isVisible="isLoading" />
  </section>
</template>

<script>
import { contactData } from '../data/contact.js'
import LoaderComponent from './LoaderComponent.vue'

export default {
  name: 'ContactsSection',
  components: {
    LoaderComponent
  },
  data() {
    return {
      contactInfo: contactData,
      isLoading: false,
      submitMessage: '',
      submitSuccess: false,
      form: {
        name: '',
        email: '',
        phone: '',
        message: ''
      }
    }
  },
  methods: {
    async submitForm() {
      if (!this.form.name || !this.form.email) {
        this.showMessage('Пожалуйста, заполните обязательные поля', false)
        return
      }
      
      this.isLoading = true
      this.submitMessage = ''
      
      try {
        // Simulate API call with loader
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Redirect to Telegram instead of actual form submission
        const message = `Здравствуйте! Меня зовут ${this.form.name}. ${this.form.message || 'Хочу записаться на консультацию.'}`
        const encodedMessage = encodeURIComponent(message)
        window.open(`${this.contactInfo.telegramUrl}?text=${encodedMessage}`, '_blank')
        
        this.showMessage('Перенаправляем в Telegram для завершения записи...', true)
        this.resetForm()
      } catch (error) {
        this.showMessage('Произошла ошибка. Попробуйте связаться через Telegram.', false)
      } finally {
        this.isLoading = false
      }
    },
    showMessage(message, success) {
      this.submitMessage = message
      this.submitSuccess = success
      setTimeout(() => {
        this.submitMessage = ''
      }, 5000)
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

<style scoped>
.submit-message {
  margin-top: var(--space-lg);
  padding: var(--space-base);
  border-radius: var(--radius-base);
  text-align: center;
  font-weight: 500;
}

.submit-message.success {
  background: rgba(76, 175, 80, 0.1);
  color: #4caf50;
  border: 1px solid rgba(76, 175, 80, 0.3);
}

.submit-message.error {
  background: rgba(244, 67, 54, 0.1);
  color: #f44336;
  border: 1px solid rgba(244, 67, 54, 0.3);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
