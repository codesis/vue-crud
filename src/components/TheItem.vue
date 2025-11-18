<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router'

const router = useRouter()

const { item } = defineProps<{ item: { id: number; title: string; description: string } }>()
const items = JSON.parse(localStorage.getItem('itemData') || '[]')

const deleteItem = async (itemId: number) => {
  try {
    const confirm = window.confirm('Are you sure you want to delete this item?')
    if (confirm) {
      const index = items.findIndex((i: { id: number }) => i.id === itemId)
      if (index !== -1) {
        items.splice(index, 1)
        localStorage.setItem('itemData', JSON.stringify(items))
      }
      router.push('/')
    }
  } catch (error) {
    console.error('Error deleting item: ', error)
  }
}
</script>

<template>
  <span style="display: none">{{ item.id }}</span>
  <span>{{ item.title }}</span>
  <p v-if="item.description">{{ item.description }}</p>
  <span>
    <RouterLink :to="`/items/edit/${item.id}`" class="btn btn-blue">Edit item</RouterLink>
    <button @click="deleteItem(item.id)" class="btn btn-red">Delete item</button>
  </span>
</template>
