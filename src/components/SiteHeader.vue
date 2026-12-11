<script setup lang="ts">
import MarqueeText from "./MarqueeText.vue";
import { marqueeText } from "../data/updates";
</script>

<template>
  <header class="header">
    <div class="banner">
      <img class="coral" src="/assets/coral/coral-pat.gif" alt="Coral Glasses getting a head pat" width="96" height="96" />
      <div class="title">
        <p class="kicker">
          <img class="pixel" src="/assets/deco/sparkle.svg" alt="" width="14" height="14" />
          welcome to
          <img class="pixel" src="/assets/deco/sparkle.svg" alt="" width="14" height="14" />
        </p>
        <a class="logo" href="/">pxotitas' homepage</a>
        <p class="sub">~ chloe · she/her · developer ~</p>
      </div>
      <div class="bowl" aria-hidden="true">
        <img class="pixel f1" src="/assets/fish/goldfish.svg" alt="" width="48" />
        <img class="pixel f2" src="/assets/fish/lemontang.svg" alt="" width="40" />
        <img class="pixel b1" src="/assets/deco/bubble.svg" alt="" width="12" />
        <img class="pixel b2" src="/assets/deco/bubble.svg" alt="" width="8" />
      </div>
    </div>
    <MarqueeText :text="marqueeText" />
  </header>
</template>

<style scoped>
.header {
  margin-bottom: 16px;
}

.banner {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  border: 2px solid var(--ink);
  border-bottom: 0;
  background:
    url("/assets/deco/star.svg") 12px 10px / 14px no-repeat,
    url("/assets/deco/star.svg") calc(100% - 140px) 80% / 10px no-repeat,
    linear-gradient(180deg, var(--cream), var(--sun));
  image-rendering: pixelated;
}

.coral {
  display: block;
  border: 2px solid var(--ink);
  background: var(--olive);
  image-rendering: auto;
}

.title {
  text-align: center;
}

.kicker {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font: bold 11px var(--font-body);
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

.logo {
  display: block;
  font: italic bold clamp(26px, 5vw, 44px) / 1.1 var(--font-title);
  color: var(--honey);
  text-decoration: none;
  -webkit-text-stroke: 1px var(--ink);
  text-shadow: 3px 3px 0 var(--ink);
}

.logo:visited,
.logo:hover {
  color: var(--honey);
  background: none;
}

.sub {
  margin: 4px 0 0;
  font-family: var(--font-mono);
  font-weight: bold;
  color: var(--olive-dark);
}

.bowl {
  position: relative;
  width: 110px;
  height: 90px;
  border: 2px solid var(--ink);
  border-radius: 50% 50% 46% 46%;
  background: linear-gradient(180deg, transparent 18%, var(--water-top) 18%, var(--water-bottom));
  overflow: hidden;
}

.bowl img {
  position: absolute;
  image-rendering: pixelated;
}

.f1 {
  top: 30px;
  animation: swim 9s linear infinite;
}

.f2 {
  top: 56px;
  animation: swim 12s linear -5s infinite;
}

.b1,
.b2 {
  bottom: 0;
  animation: rise 4s linear infinite;
}

.b1 {
  left: 70px;
}

.b2 {
  left: 30px;
  animation-delay: -2s;
}

@keyframes swim {
  0%,
  100% {
    left: -6px;
    transform: scaleX(1);
  }
  47% {
    left: 62px;
    transform: scaleX(1);
  }
  50% {
    left: 62px;
    transform: scaleX(-1);
  }
  97% {
    left: -6px;
    transform: scaleX(-1);
  }
}

@keyframes rise {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-80px);
    opacity: 0;
  }
}

@media (max-width: 640px) {
  .banner {
    grid-template-columns: 1fr;
    justify-items: center;
  }

  .bowl {
    display: none;
  }
}
</style>
