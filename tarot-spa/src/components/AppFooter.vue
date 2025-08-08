<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <div class="logo">
            <h3>taro&etc.</h3>
            <p>кубанский генератор рандомных ответов, маг, чародей, конспиролог, таролог</p>
          </div>
        </div>
        
        <div class="footer-section">
          <h4>Навигация</h4>
          <ul>
            <li><router-link to="/">Главная</router-link></li>
            <li><router-link to="/about">Обо мне</router-link></li>
            <li><router-link to="/courses">Курсы</router-link></li>
            <li><router-link to="/contact">Контакты</router-link></li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h4>Контакты</h4>
          <p>+79253694105</p>
          <p>info@taroandetc.ru</p>
        </div>
        
        <div class="footer-section">
          <h4>Социальные сети</h4>
          <div class="social-links">
            <a href="https://t.me/taroandetc" target="_blank" class="social-link">Telegram</a>
            <a href="#" class="social-link">Instagram</a>
            <a href="#" class="social-link">VK</a>
          </div>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; 2024 taro&etc. Все права защищены.</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter'
}
</script>
