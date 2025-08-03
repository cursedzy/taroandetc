<template>
  <section class="section">
    <div class="container">
      <div class="about-content">
        <div class="about-image">
          <img src="./assets/placeholder.svg?height=300&width=300" alt="Обо мне" />
        </div>
        <div class="about-text">
          <h2>Обо мне</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla minima veniam itaque, modi nostrum iure autem harum perferendis ipsam optio, in dolorum ut similique culpa aperiam praesentium velit? At, numquam.
          </p>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reiciendis, at consectetur libero tempora eos qui beatae quisquam facilis, maxime eius minima perspiciatis ut similique amet nobis placeat assumenda veritatis sunt?
          </p>
          <div class="credentials">
            <div class="credential">
              <h4>Опыт</h4>
              <span>10+ лет</span>
            </div>
            <div class="credential">
              <h4>Консультаций</h4>
              <span>1000+</span>
            </div>
            <div class="credential">
              <h4>Учеников</h4>
              <span>200+</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutSection'
}
</script>

<style scoped>
.section {
  padding: 80px 0;
  background: #fff;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.about-content {
  display: flex;
  align-items: center;
  gap: 60px;
}

.about-image {
  flex: 0 0 300px;
}

.about-image img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: 50%;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

.about-text {
  flex: 1;
}

.about-text h2 {
  font-size: 36px;
  color: #333;
  margin-bottom: 30px;
  font-weight: bold;
}

.about-text p {
  font-size: 16px;
  line-height: 1.8;
  color: #666;
  margin-bottom: 20px;
}

.credentials {
  display: flex;
  gap: 40px;
  margin-top: 40px;
}

.credential {
  text-align: center;
}

.credential h4 {
  font-size: 14px;
  color: #999;
  margin-bottom: 5px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.credential span {
  font-size: 24px;
  font-weight: bold;
  color: rgb(31, 20, 22)
}

@media (max-width: 768px) {
  .about-content {
    flex-direction: column;
    text-align: center;
    gap: 40px;
  }
  
  .about-image {
    flex: none;
  }
  
  .credentials {
    justify-content: center;
  }
}
</style>
