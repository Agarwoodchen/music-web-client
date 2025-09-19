<template>
  <div class="music-app" :class="theme">
    <Header />

    <main class="main-content">
      <h1>欢迎来到 MusicWeb</h1>

      <!-- 歌曲推荐 -->
      <section class="section">
        <h2>热门歌曲推荐</h2>
        <div class="grid">
          <div v-for="n in 8" :key="'song-'+n" class="card song-card">
            <img :src="`https://picsum.photos/200/200?random=${n}`" alt="song cover" />
            <div class="info">
              <p>歌曲 {{ n }}</p>
              <p>歌手 {{ n }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 歌单推荐 -->
      <section class="section">
        <h2>歌单推荐</h2>
        <div class="grid">
          <div v-for="n in 6" :key="'playlist-'+n" class="card playlist-card">
            <img :src="`https://picsum.photos/300/200?random=${n+10}`" alt="playlist cover" />
            <div class="info">
              <h3>歌单 {{ n }}</h3>
              <p>流行 / 摇滚 / 爵士</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 新歌首发 -->
      <section class="section">
        <h2>新歌首发</h2>
        <div class="grid">
          <div v-for="n in 4" :key="'newsong-'+n" class="card newsong-card">
            <img :src="`https://picsum.photos/300/150?random=${n+20}`" alt="new song" />
            <div class="info">
              <p>新歌 {{ n }}</p>
              <p>歌手 {{ n }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 精彩推荐 -->
      <section class="section">
        <h2>精彩推荐</h2>
        <div class="grid">
          <div v-for="n in 4" :key="'recommend-'+n" class="card recommend-card">
            <img :src="`https://picsum.photos/300/150?random=${n+30}`" alt="recommend cover" />
            <div class="info">
              <p>精彩内容 {{ n }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 榜单 -->
      <section class="section">
        <h2>音乐榜单</h2>
        <div class="grid">
          <div v-for="n in 5" :key="'chart-'+n" class="card chart-card">
            <img :src="`https://picsum.photos/300/150?random=${n+40}`" alt="chart cover" />
            <div class="info">
              <p>榜单 {{ n }}</p>
            </div>
          </div>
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
  background-color: var(--bg-color);
  color: var(--text-color);
  transition: background-color 0.3s, color 0.3s;
  font-family: 'Arial', sans-serif;
}

.main-content {
  flex: 1;
  padding: 2rem;
}

.section {
  margin-top: 2.5rem;
}

.section h2 {
  margin-bottom: 1rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.5rem;
}

.card {
  background-color: var(--card-bg);
  color: var(--text-color);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  transition: transform 0.3s;
  cursor: pointer;
}
.card:hover {
  transform: translateY(-5px);
}

.card img {
  width: 100%;
  height: 140px;
  object-fit: cover;
}

.card .info {
  padding: 0.75rem;
}

.song-card img, .newsong-card img, .recommend-card img, .chart-card img {
  height: 140px;
  object-fit: cover;
}
</style>
