<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from "vue";

defineProps({
  label: { type: String, required: true },
  enterLabel: { type: String, required: true },
  exitLabel: { type: String, required: true },
});

const frame = ref(null);
const button = ref(null);
const mode = ref(null);
let switching = false;
let restorePage;

function isolateBackground(element) {
  const doc = element.ownerDocument;
  const inertSiblings = [];
  for (let node = element; node !== doc.body && node.parentElement; node = node.parentElement) {
    for (const sibling of node.parentElement.children) {
      if (sibling === node || !(sibling instanceof HTMLElement) || sibling.inert) continue;
      sibling.inert = true;
      inertSiblings.push(sibling);
    }
  }
  const style = doc.documentElement.style;
  const overflow = style.overflow;
  style.overflow = "hidden";
  return () => {
    style.overflow = overflow;
    for (const sibling of inertSiblings) sibling.inert = false;
  };
}

function setMode(nextMode) {
  if (!frame.value || mode.value === nextMode) return;
  if (!nextMode) {
    restorePage?.();
    restorePage = undefined;
  } else if (!mode.value) {
    restorePage = isolateBackground(frame.value);
  }
  mode.value = nextMode;
  void nextTick(() => button.value?.focus());
}

function syncFullscreen() {
  const element = frame.value;
  if (element?.ownerDocument.fullscreenElement === element) setMode("native");
  else if (mode.value === "native") setMode(null);
}

function handleEscape(event) {
  if (mode.value === "viewport" && event.key === "Escape" && !event.defaultPrevented) {
    event.preventDefault();
    setMode(null);
  }
}

async function toggleFullscreen() {
  const element = frame.value;
  if (!element || switching) return;
  if (mode.value === "viewport") {
    setMode(null);
    return;
  }

  const doc = element.ownerDocument;
  const exiting = doc.fullscreenElement === element;
  switching = true;
  try {
    if (exiting) await doc.exitFullscreen();
    else if (doc.fullscreenEnabled && element.requestFullscreen) await element.requestFullscreen();
    else setMode("viewport");
    syncFullscreen();
  } catch {
    // 浏览器拒绝原生全屏时，保留当前节点并填满文档视口。
    if (!exiting && element.isConnected) setMode("viewport");
    else syncFullscreen();
  } finally {
    switching = false;
  }
}

onMounted(() => {
  document.addEventListener("fullscreenchange", syncFullscreen);
  document.addEventListener("keydown", handleEscape);
});

onBeforeUnmount(() => {
  document.removeEventListener("fullscreenchange", syncFullscreen);
  document.removeEventListener("keydown", handleEscape);
  restorePage?.();
  if (frame.value && document.fullscreenElement === frame.value) {
    void document.exitFullscreen().catch(() => {});
  }
});
</script>

<template>
  <div
    ref="frame"
    class="login-demo-frame"
    :data-preview-mode="mode"
    :role="mode ? 'dialog' : undefined"
    :aria-modal="mode ? 'true' : undefined"
    :aria-label="mode ? label : undefined"
  >
    <div class="login-demo-actions">
      <button ref="button" type="button" @click="toggleFullscreen">
        {{ mode ? exitLabel : enterLabel }}
      </button>
    </div>
    <slot />
  </div>
</template>

<style scoped>
.login-demo-actions {
  display: flex;
  justify-content: flex-end;
  margin-block-end: 0.5rem;
}

.login-demo-actions button {
  min-block-size: 2.75rem;
  padding-inline: 0.875rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.375rem;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  cursor: pointer;
}

.login-demo-actions button:hover {
  border-color: var(--vp-c-brand-1);
}

.login-demo-actions button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.login-demo-frame :deep(.login-demo-language) {
  display: flex;
  gap: 0.25rem;
}

.login-demo-frame :deep(.login-demo-language button) {
  min-inline-size: 2.75rem;
  min-block-size: 2.75rem;
  padding-inline: 0.625rem;
  border-radius: 999px;
  color: var(--vp-c-text-2);
  font: inherit;
  font-size: 0.875rem;
  cursor: pointer;
}

.login-demo-frame :deep(.login-demo-language button[aria-pressed="true"]) {
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-1);
  font-weight: 650;
}

.login-demo-frame :deep(.login-demo-language button:focus-visible) {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.login-demo-frame[data-preview-mode] {
  box-sizing: border-box;
  padding: clamp(0.75rem, 2vw, 1.5rem);
  overflow: auto;
  overscroll-behavior: contain;
  background: var(--vp-c-bg);
}

.login-demo-frame[data-preview-mode="viewport"] {
  position: fixed;
  z-index: 1000;
  inset: 0;
}

.login-demo-frame[data-preview-mode] .login-demo-actions {
  position: sticky;
  z-index: 1;
  inset-block-start: 0;
}

.login-demo-frame[data-preview-mode] :deep(.code-preview) {
  border: 0;
}

.login-demo-frame[data-preview-mode] :deep(.preview-container) {
  padding: 0;
}

.login-demo-frame[data-preview-mode] :deep(.operate-container),
.login-demo-frame[data-preview-mode] :deep(l-source-code) {
  display: none !important;
}

.login-demo-frame[data-preview-mode] :deep(l-login) {
  --l-login-min-height: max(30rem, calc(100dvh - 8rem));
}
</style>