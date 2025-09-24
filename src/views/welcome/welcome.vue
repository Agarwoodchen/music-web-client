<template>
  <div class="music-app" :class="theme">
    <main class="main-content">
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-content">
          <h1 class="hero-title">欢迎来到 MusicWeb</h1>
          <p class="hero-subtitle">发现无限音乐，享受极致体验</p>
          <div class="hero-buttons">
             <router-link to="/login"><button class="btn-primary">立即收听</button></router-link>
            
            <button class="btn-secondary">免费试用</button>
          </div>
        </div>
        <div class="hero-visual">
          <div class="music-wave">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>
      </section>

      <!-- Featured Playlists -->
      <section class="featured-section">
        <h2 class="section-title">精选歌单</h2>
        <div class="playlist-grid">
          <div class="playlist-card card">
            <div class="playlist-cover">
              <div class="play-overlay">▶</div>
            </div>
            <h3>今日热门</h3>
            <p>最受欢迎的50首歌曲</p>
          </div>
          <div class="playlist-card card">
            <div class="playlist-cover">
              <div class="play-overlay">▶</div>
            </div>
            <h3>放松时光</h3>
            <p>舒缓心灵的轻音乐</p>
          </div>
          <div class="playlist-card card">
            <div class="playlist-cover">
              <div class="play-overlay">▶</div>
            </div>
            <h3>运动节奏</h3>
            <p>激发能量的动感音乐</p>
          </div>
          <div class="playlist-card card">
            <div class="playlist-cover">
              <div class="play-overlay">▶</div>
            </div>
            <h3>深夜电台</h3>
            <p>陪伴你的深夜旋律</p>
          </div>
        </div>
      </section>

      <!-- New Releases -->
      <section class="new-releases">
        <h2 class="section-title">最新发行</h2>
        <div class="releases-container">
          <div class="release-item">
            <div class="album-cover"></div>
            <div class="release-info">
              <h4>梦境之声</h4>
              <p class="artist">张艺术家</p>
              <p class="release-date">2024年12月</p>
            </div>
            <button class="favorite-btn">♡</button>
          </div>
          <div class="release-item">
            <div class="album-cover"></div>
            <div class="release-info">
              <h4>城市之光</h4>
              <p class="artist">李音乐</p>
              <p class="release-date">2024年12月</p>
            </div>
            <button class="favorite-btn">♡</button>
          </div>
          <div class="release-item">
            <div class="album-cover"></div>
            <div class="release-info">
              <h4>星空漫步</h4>
              <p class="artist">王创作</p>
              <p class="release-date">2024年11月</p>
            </div>
            <button class="favorite-btn">♡</button>
          </div>
        </div>
      </section>

      <!-- Trending Artists -->
      <section class="trending-artists">
        <h2 class="section-title">热门艺术家</h2>
        <div class="artists-scroll">
          <div class="artist-card">
            <div class="artist-avatar"></div>
            <h4>周深</h4>
            <p>150万粉丝</p>
            <button class="follow-btn">关注</button>
          </div>
          <div class="artist-card">
            <div class="artist-avatar"></div>
            <h4>邓紫棋</h4>
            <p>280万粉丝</p>
            <button class="follow-btn">关注</button>
          </div>
          <div class="artist-card">
            <div class="artist-avatar"></div>
            <h4>林俊杰</h4>
            <p>320万粉丝</p>
            <button class="follow-btn">关注</button>
          </div>
          <div class="artist-card">
            <div class="artist-avatar"></div>
            <h4>毛不易</h4>
            <p>180万粉丝</p>
            <button class="follow-btn">关注</button>
          </div>
          <div class="artist-card">
            <div class="artist-avatar"></div>
            <h4>薛之谦</h4>
            <p>260万粉丝</p>
            <button class="follow-btn">关注</button>
          </div>
        </div>
      </section>

      <!-- Music Categories -->
      <section class="music-categories">
        <h2 class="section-title">音乐分类</h2>
        <div class="categories-grid">
          <div class="category-tile" style="--gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
            <span>流行</span>
          </div>
          <div class="category-tile" style="--gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
            <span>摇滚</span>
          </div>
          <div class="category-tile" style="--gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
            <span>电子</span>
          </div>
          <div class="category-tile" style="--gradient: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
            <span>古典</span>
          </div>
          <div class="category-tile" style="--gradient: linear-gradient(135deg, #fa709a 0%, #fee140 100%);">
            <span>爵士</span>
          </div>
          <div class="category-tile" style="--gradient: linear-gradient(135deg, #30cfd0 0%, #330867 100%);">
            <span>说唱</span>
          </div>
        </div>
      </section>

      <!-- Live Radio -->
      <section class="live-radio">
        <h2 class="section-title">在线电台</h2>
        <div class="radio-stations">
          <div class="radio-card card">
            <div class="radio-icon">📻</div>
            <h3>热歌FM</h3>
            <p class="listeners">12.5K 在线</p>
            <div class="live-indicator">
              <span class="pulse"></span>
              直播中
            </div>
          </div>
          <div class="radio-card card">
            <div class="radio-icon">🎵</div>
            <h3>经典怀旧</h3>
            <p class="listeners">8.2K 在线</p>
            <div class="live-indicator">
              <span class="pulse"></span>
              直播中
            </div>
          </div>
          <div class="radio-card card">
            <div class="radio-icon">🎸</div>
            <h3>独立音乐</h3>
            <p class="listeners">5.7K 在线</p>
            <div class="live-indicator">
              <span class="pulse"></span>
              直播中
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features">
        <h2 class="section-title">为什么选择 MusicWeb</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🎧</div>
            <h3>高品质音频</h3>
            <p>无损音质，极致听觉享受</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🌍</div>
            <h3>全球音乐库</h3>
            <p>千万曲库，覆盖全球音乐</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📱</div>
            <h3>多平台同步</h3>
            <p>随时随地，无缝切换</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🤖</div>
            <h3>智能推荐</h3>
            <p>AI算法，精准推荐喜好</p>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <div class="cta-content">
          <h2>开启你的音乐之旅</h2>
          <p>立即加入，享受首月免费会员特权</p>
          <button class="cta-button">立即开始</button>
        </div>
      </section>
    </main>
    
    <Footer />
  </div>
</template>

<script setup>
import { inject } from "vue"
import { ThemeSymbol } from "../../theme-context.js"
import Header from "../../components/Header.vue"
import Footer from "../../components/Footer.vue"

const themeContext = inject(ThemeSymbol)
if (!themeContext) throw new Error("Theme context not provided")
const { theme } = themeContext
</script>

<style scoped>
.music-app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  /* background-color: var(--bg-color); */
  color: var(--text-color);
  transition: background-color 0.3s, color 0.3s;
  font-family: 'Arial', sans-serif;
}

.main-content {
  flex: 1;
  width: 100%;
}

/* Hero Section */
.hero-section {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 60px 5%;
  min-height: 500px;
  /* background: linear-gradient(135deg, var(--hover-bg) 0%, var(--card-bg) 100%); */
  overflow: hidden; /* 防止伪元素溢出 */
}

.hero-section::before {
  content: "";
  position: absolute;
  inset: 0;
  background: url('../../../public/img/background/bgc1.jpg')  no-repeat;
  filter: blur(12px);
  /* transform: scale(1.1); 放大避免边缘模糊产生空隙 */
  z-index: -1; /* 保证内容在前 */
}

.hero-content {
  flex: 1;
  max-width: 600px;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: bold;
  margin-bottom: 20px;
  background: linear-gradient(90deg, var(--button-bg), var(--link-color));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 40px;
  opacity: 0.8;
}

.hero-buttons {
  display: flex;
  gap: 20px;
}

.btn-primary {
  background-color: var(--button-bg);
  color: var(--button-text-color);
  padding: 15px 40px;
  font-size: 1.1rem;
  border-radius: 50px;
  transition: transform 0.3s, box-shadow 0.3s;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px var(--shadow-color);
}

.btn-secondary {
  background-color: transparent;
  color: var(--text-color);
  border: 2px solid var(--border-color);
  padding: 15px 40px;
  font-size: 1.1rem;
  border-radius: 50px;
}

.hero-visual {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.music-wave {
  display: flex;
  gap: 8px;
  height: 100px;
}

.music-wave span {
  width: 8px;
  background: var(--button-bg);
  border-radius: 4px;
  animation: wave 1.2s ease-in-out infinite;
}

.music-wave span:nth-child(2) { animation-delay: 0.2s; }
.music-wave span:nth-child(3) { animation-delay: 0.4s; }
.music-wave span:nth-child(4) { animation-delay: 0.6s; }
.music-wave span:nth-child(5) { animation-delay: 0.8s; }

@keyframes wave {
  0%, 100% { height: 40px; }
  50% { height: 100px; }
}

/* Section Commons */
.section-title {
  font-size: 2.5rem;
  margin-bottom: 40px;
  text-align: center;
  font-weight: bold;
}

section {
  padding: 80px 5%;
}

/* Featured Playlists */
.playlist-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.playlist-card {
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  text-align: center;
}

.playlist-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px var(--shadow-color);
}

.playlist-cover {
  width: 100%;
  height: 200px;
  background: linear-gradient(135deg, var(--button-bg), var(--link-color));
  border-radius: 12px;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.play-overlay {
  font-size: 3rem;
  color: white;
  opacity: 0;
  transition: opacity 0.3s;
}

.playlist-card:hover .play-overlay {
  opacity: 1;
}

.playlist-card h3 {
  font-size: 1.3rem;
  margin-bottom: 10px;
}

.playlist-card p {
  opacity: 0.7;
  font-size: 0.95rem;
}

/* New Releases */
.new-releases {
  background-color: var(--card-bg);
}

.releases-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.release-item {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px;
  background-color: var(--bg-color);
  border-radius: 12px;
  transition: transform 0.3s;
}

.release-item:hover {
  transform: translateX(10px);
}

.album-cover {
  width: 80px;
  height: 80px;
  background: linear-gradient(45deg, var(--success-color), var(--warning-color));
  border-radius: 8px;
}

.release-info {
  flex: 1;
}

.release-info h4 {
  font-size: 1.2rem;
  margin-bottom: 5px;
}

.artist {
  color: var(--link-color);
  margin-bottom: 5px;
}

.release-date {
  opacity: 0.6;
  font-size: 0.9rem;
}

.favorite-btn {
  background: none;
  color: var(--favorite-bg);
  font-size: 1.5rem;
  padding: 10px;
  transition: transform 0.3s;
}

.favorite-btn:hover {
  transform: scale(1.2);
}

/* Trending Artists */
.artists-scroll {
  display: flex;
  gap: 30px;
  overflow-x: auto;
  padding: 20px 0;
}

.artist-card {
  min-width: 200px;
  text-align: center;
  padding: 30px 20px;
  background-color: var(--card-bg);
  border-radius: 16px;
  transition: transform 0.3s;
}

.artist-card:hover {
  transform: translateY(-10px);
}

.artist-avatar {
  width: 100px;
  height: 100px;
  background: radial-gradient(circle, var(--link-color), var(--button-bg));
  border-radius: 50%;
  margin: 0 auto 15px;
}

.artist-card h4 {
  font-size: 1.2rem;
  margin-bottom: 8px;
}

.artist-card p {
  opacity: 0.7;
  margin-bottom: 15px;
}

.follow-btn {
  background-color: var(--button-bg);
  color: var(--button-text-color);
  padding: 8px 30px;
  border-radius: 20px;
  font-size: 0.95rem;
}

/* Music Categories */
.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 25px;
}

.category-tile {
  height: 150px;
  background: var(--gradient);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.category-tile:hover {
  transform: scale(1.05);
  box-shadow: 0 15px 30px var(--shadow-color);
}

/* Live Radio */
.live-radio {
  background-color: var(--card-bg);
}

.radio-stations {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
}

.radio-card {
  text-align: center;
  padding: 40px 30px;
  position: relative;
}

.radio-icon {
  font-size: 3rem;
  margin-bottom: 20px;
}

.radio-card h3 {
  font-size: 1.5rem;
  margin-bottom: 10px;
}

.listeners {
  opacity: 0.7;
  margin-bottom: 20px;
}

.live-indicator {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--error-color);
  font-weight: bold;
}

.pulse {
  display: inline-block;
  width: 10px;
  height: 10px;
  background-color: var(--error-color);
  border-radius: 50%;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(248, 113, 113, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(248, 113, 113, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(248, 113, 113, 0);
  }
}

/* Features */
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
}

.feature-card {
  text-align: center;
  padding: 40px 20px;
  background-color: var(--card-bg);
  border-radius: 16px;
  transition: transform 0.3s;
}

.feature-card:hover {
  transform: translateY(-10px);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 1.4rem;
  margin-bottom: 15px;
}

.feature-card p {
  opacity: 0.7;
  line-height: 1.6;
}

/* CTA Section */
.cta-section {
  background: linear-gradient(135deg, var(--button-bg), var(--link-color));
  padding: 100px 5%;
  text-align: center;
  color: white;
}

.cta-content h2 {
  font-size: 3rem;
  margin-bottom: 20px;
}

.cta-content p {
  font-size: 1.3rem;
  margin-bottom: 40px;
  opacity: 0.95;
}

.cta-button {
  background-color: white;
  color: var(--button-bg);
  padding: 18px 50px;
  font-size: 1.2rem;
  border-radius: 50px;
  font-weight: bold;
  transition: transform 0.3s, box-shadow 0.3s;
}

.cta-button:hover {
  transform: scale(1.05);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-section {
    flex-direction: column;
    text-align: center;
    padding: 40px 5%;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-buttons {
    justify-content: center;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  section {
    padding: 60px 5%;
  }
  
  .cta-content h2 {
    font-size: 2rem;
  }
  
  .cta-content p {
    font-size: 1.1rem;
  }
}

/* Scrollbar Styling */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--scrollbar-bg);
}

::-webkit-scrollbar-thumb {
  background: var(--scrollbar-thumb);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--border-color);
}
</style>