<template>
  <div class="contact-page">
    <div class="page-header">
      <div class="container">
        <h1>Контакты</h1>
        <p>Свяжитесь со мной для консультации</p>
      </div>
    </div>
    
    <ContactsSection />
  </div>
</template>

<script>
import ContactsSection from '../components/ContactsSection.vue'

export default {
  name: 'ContactPage',
  components: {
    ContactsSection
  }
}
</script>
