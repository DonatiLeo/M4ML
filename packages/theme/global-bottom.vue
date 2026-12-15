<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import miageLogo from './assets/logo-miage-nice.jpg'
import ucaDs4hLogo from './assets/logo-uca-ds4h.png'

const { currentPage, tocTree, goFirst } = useNav()
const { $slidev } = useSlideContext()

const chapterTitle = computed(() => {
  const full = $slidev.configs.title || ''
  const parts = full.split('—')
  return parts.length > 1 ? parts.slice(1).join('—').trim() : full
})

interface TocNode {
  title?: string
  level?: number
  active?: boolean
  activeParent?: boolean
  hasActiveParent?: boolean
  path?: string
  no?: number
  children?: TocNode[]
}

const activeLevel1 = computed(() => {
  const page = currentPage.value
  const tree = (tocTree.value || []) as TocNode[]
  let current = ''
  const walk = (nodes: TocNode[], parentL1: string) => {
    for (const node of nodes) {
      const l1 = node.level === 1 ? (node.title || parentL1) : parentL1
      if (node.level === 1 && (node.active || node.activeParent || node.hasActiveParent) && node.title) {
        current = node.title
      } else if (node.no && node.no <= page && l1) {
        current = l1
      }
      if (node.children?.length) {
        walk(node.children, l1)
      }
    }
  }
  walk(tree, '')
  return current
})

const breadcrumb = computed(() => {
  const author = 'Leombattista Donati'
  const chap = chapterTitle.value
  const sec = activeLevel1.value
  if (chap && sec) return `${author} · ${chap} ▸ ${sec}`
  if (chap) return `${author} · ${chap}`
  return author
})

function goToFirstSlide(e: MouseEvent) {
  const target = e.currentTarget as HTMLElement | null
  target?.blur()
  goFirst()
}
</script>

<template>
  <div class="ppt-master-bg" aria-hidden="true">
    <svg class="ppt-wave-tl" viewBox="0 0 340 160" preserveAspectRatio="none">
      <path d="M0,0 L340,0 C240,10 150,70 0,160 Z" />
    </svg>
    <svg class="ppt-wave-br" viewBox="0 0 380 180" preserveAspectRatio="none">
      <path d="M380,180 L0,180 C120,165 240,105 380,0 Z" />
    </svg>
    <img :src="ucaDs4hLogo" class="ppt-logo-tl" alt="Université Côte d'Azur · DS4H" />
    <img :src="miageLogo" class="ppt-logo-br" alt="MIAGE Nice" />
  </div>

  <button
    v-if="currentPage > 1"
    class="ppt-home-btn"
    type="button"
    title="Retour à la couverture (Home / 0)"
    @click.stop="goToFirstSlide"
  >
    <svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor" aria-hidden="true">
      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
    </svg>
  </button>

  <div v-if="currentPage > 1" class="ppt-author-sw" :title="breadcrumb">
    {{ breadcrumb }}
  </div>

  <div v-if="$slidev.nav.currentPage > 1" class="ppt-slide-num">
    {{ $slidev.nav.currentPage }}
  </div>
</template>
