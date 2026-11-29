<script setup lang="ts">
import { ref } from "vue";

type Tool = "pen" | "eraser";

const canvas = ref<HTMLCanvasElement | null>(null);

const colors = ["#161616", "#245cce", "#dc3535"];

const color = ref<string>(colors[0] ?? "#161616");
const tool = ref<Tool>("pen");

let activePointer: number | null = null;
let lastX = 0;
let lastY = 0;

function selectColor(value: string) {
  color.value = value;
  tool.value = "pen";
}

function getPosition(event: PointerEvent) {
  const element = canvas.value!;
  const rect = element.getBoundingClientRect();

  return {
    x: (event.clientX - rect.left) * (element.width / rect.width),
    y: (event.clientY - rect.top) * (element.height / rect.height),
  };
}

function setupContext(ctx: CanvasRenderingContext2D) {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.strokeStyle = color.value;
  ctx.fillStyle = color.value;

  ctx.lineWidth = tool.value === "eraser" ? 24 : 3;

  ctx.globalCompositeOperation =
    tool.value === "eraser" ? "destination-out" : "source-over";
}

function startDrawing(event: PointerEvent) {
  const element = canvas.value;
  const ctx = element?.getContext("2d");

  if (!element || !ctx) return;
  if (activePointer !== null || event.button !== 0) return;

  activePointer = event.pointerId;

  element.setPointerCapture(event.pointerId);

  const { x, y } = getPosition(event);

  lastX = x;
  lastY = y;

  setupContext(ctx);

  // Рисуем точку при одиночном нажатии
  ctx.beginPath();
  ctx.arc(x, y, ctx.lineWidth / 2, 0, Math.PI * 2);
  ctx.fill();
}

function draw(event: PointerEvent) {
  if (activePointer !== event.pointerId) return;

  const ctx = canvas.value?.getContext("2d");

  if (!ctx) return;

  const { x, y } = getPosition(event);

  setupContext(ctx);

  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(x, y);
  ctx.stroke();

  lastX = x;
  lastY = y;
}

function stopDrawing(event: PointerEvent) {
  if (activePointer === event.pointerId) {
    activePointer = null;
  }
}

function clearCanvas() {
  const element = canvas.value;
  const ctx = element?.getContext("2d");

  if (!element || !ctx) return;

  ctx.clearRect(0, 0, element.width, element.height);
}
</script>

<template>
  <div class="drawing">
    <div class="drawing__toolbar">
      <!-- Цвета -->
      <button
        v-for="item in colors"
        :key="item"
        type="button"
        class="drawing__button"
        :class="{ active: color === item }"
        :aria-pressed="color === item"
        :aria-label="`Цвет ${item}`"
        @click="selectColor(item)"
      >
        <span class="drawing__color" :style="{ backgroundColor: item }" />
      </button>

      <div class="drawing__divider" />

      <!-- Перо -->
      <button
        type="button"
        class="drawing__button"
        :class="{ active: tool === 'pen' }"
        :aria-pressed="tool === 'pen'"
        aria-label="Перо"
        title="Перо"
        @click="tool = 'pen'"
      >
        <svg viewBox="0 0 24 24">
          <path d="m16 3 5 5L8 21l-5 1 1-5L16 3Z" />
          <path d="m13 6 5 5" />
        </svg>
      </button>

      <!-- Ластик -->
      <button
        type="button"
        class="drawing__button"
        :class="{ active: tool === 'eraser' }"
        :aria-pressed="tool === 'eraser'"
        aria-label="Ластик"
        title="Ластик"
        @click="tool = 'eraser'"
      >
        <svg viewBox="0 0 24 24">
          <path d="m3 14 10-11a2 2 0 0 1 3 0l5 5a2 2 0 0 1 0 3L11 21H9z" />
          <path d="m8 9 9 9M11 21h11" />
        </svg>
      </button>

      <!-- Очистить -->
      <button
        type="button"
        class="drawing__button drawing__clear"
        aria-label="Очистить холст"
        title="Очистить холст"
        @click="clearCanvas"
      >
        <svg viewBox="0 0 24 24">
          <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15" />
          <path d="M10 10v7M14 10v7" />
        </svg>
      </button>
    </div>

    <canvas
      ref="canvas"
      class="drawing__canvas"
      width="600"
      height="360"
      @pointerdown="startDrawing"
      @pointermove="draw"
      @pointerup="stopDrawing"
      @pointercancel="stopDrawing"
      @lostpointercapture="stopDrawing"
    />
  </div>
</template>

<style scoped lang="scss">
.drawing {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  min-width: 0;
  padding: 12px;
  border: var(--light-border);

  &__toolbar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
  }

  &__button {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4px;
    border: none;
    border-radius: 5px;
    background: transparent;
    color: var(--accent-color);
    cursor: pointer;
    transition:
      background-color 0.2s,
      opacity 0.2s;

    &:hover {
      background-color: rgba(128, 128, 128, 0.1);
    }

    &.active {
      background-color: rgba(128, 128, 128, 0.15);
    }

    &:has(.drawing__color) {
      background: transparent;

      &.active .drawing__color {
        outline: 1px solid var(--accent-color);
        outline-offset: 4px;
      }

      &:hover {
        opacity: 0.7;
      }
    }

    svg {
      width: 19px;
      height: 19px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  }

  &__color {
    display: block;
    width: 17px;
    height: 17px;
    border-radius: 50%;
  }

  &__divider {
    width: 1px;
    height: 17px;
    margin: 0 6px;
    background-color: var(--accent-color);
    opacity: 0.2;
  }

  &__clear {
    margin-left: auto;
    opacity: 0.5;

    &:hover {
      opacity: 1;
    }
  }

  &__canvas {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 5 / 3;
    background-color: #fff;
    cursor: crosshair;
    touch-action: none;
    user-select: none;
  }
}

@media (max-width: 800px) {
  .drawing {
    display: none;
  }
}
</style>
