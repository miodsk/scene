<script setup lang="ts">
import {ref, computed, useTemplateRef} from 'vue'

const containerRef = useTemplateRef('container')
const listRef = useTemplateRef('listRef')
const list = ref(Array.from({length: 10000}, (_, i) => ({
  id: i,
  name: `Item - ${i}`
})))
const start = ref(0)
const end = ref(20)
const listScrollTop = ref(0)
const itemHeight = ref(30)
const spaceHeight = computed(() => {
  return itemHeight.value * list.value.length
})
const renderList = computed(() => {
  return list.value.slice(start.value, end.value)
})
const handleScroll = (e: Event) => {
  if (containerRef.value) {
    const st = containerRef.value.scrollTop

    listScrollTop.value = Math.floor(st / itemHeight.value) * itemHeight.value

    // 2. 关键：更新数据的起始和结束索引！
    // 滚了多少像素 / 每个项目高度 = 应该从第几个开始显示
    const newStart = Math.floor(st / itemHeight.value)
    if (newStart !== start.value) {
      start.value = newStart
      end.value = newStart + 20 // 20 是你定义的显示数量
    }
  }
}
</script>

<template>
  <div id="container" @scroll="handleScroll" ref="container">
    <div :style="{position:'absolute',top:listScrollTop + 'px'}" ref="listRef">
      <div v-for="item in renderList" :key="item.id" :style="{height:itemHeight + 'px',}">
        {{ item.name }}
      </div>
    </div>
    <div :style="{height:spaceHeight + 'px',zIndex:-1,position:'absolute',background:'lightpink',width:'100%'}"></div>
  </div>
</template>

<style scoped>
#container {
  width: 200px;
  height: 600px;
  overflow-y: scroll;
  overflow-x: hidden;
  position: relative;
}
</style>
