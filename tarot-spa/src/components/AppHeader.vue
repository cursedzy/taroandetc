<template>
  <header class="header">
    <div class="container">
      <div class="logo">
        <h1>ТАРО</h1>
        <span>&etc</span>
      </div>
      
      <nav class="nav" :class="{ 'nav-open': isMenuOpen }">
        <ul class="nav-list">
          <li><router-link to="/" @click="closeMenu">Главная</router-link></li>
          <li><router-link to="/about" @click="closeMenu">Обо мне</router-link></li>
          <li><router-link to="/readings" @click="closeMenu">Расклады</router-link></li>
          <li><router-link to="/courses" @click="closeMenu">Курсы</router-link></li>
          <li><router-link to="/blog" @click="closeMenu">Блог</router-link></li>
          <li><router-link to="/contact" @click="closeMenu">Контакты</router-link></li>
        </ul>
      </nav>
      
      <button class="menu-toggle" @click="toggleMenu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>
</template>

<script>
export default {
  name: 'AppHeader',
  data() {
    return {
      isMenuOpen: false
    }
  },
  methods: {
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen
    },
    closeMenu() {
      this.isMenuOpen = false
    }
  }
}
</script>

<style scoped>
.header {
  background: #fff;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
}

.logo h1 {
  font-size: 24px;
  font-weight: bold;
  color: rgb(31, 20, 22);
  margin: 0;
}

.logo span {
  font-size: 12px;
  color: #666;
  display: block;
  margin-top: -5px;
}

.nav-list {
  display: flex;
  list-style: none;
  gap: 30px;
}

.nav-list a {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  transition: color 0.3s;
  position: relative;
}

.nav-list a:hover,
.nav-list a.router-link-active {
  color: rgb(31, 20, 22);
}

.nav-list a.router-link-active::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  right: 0;
  height: 2px;
  background: rgb(31, 20, 22);
}

.menu-toggle {
  display: none;
  flex-direction: column;
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
}

.menu-toggle span {
  width: 25px;
  height: 3px;
  background: #333;
  margin: 3px 0;
  transition: 0.3s;
}

@media (max-width: 768px) {
  .menu-toggle {
    display: flex;
  }
  
  .nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #fff;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s;
  }
  
  .nav-open {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }
  
  .nav-list {
    flex-direction: column;
    padding: 20px;
    gap: 15px;
  }
}
</style>
