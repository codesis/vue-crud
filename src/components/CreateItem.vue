<script setup lang="ts">
import { reactive } from 'vue'
import router from '@/router'

const form = reactive({
  title: '',
  description: '',
})
const items: Array<unknown> = JSON.parse(localStorage.getItem('itemData') || '[]')

const handleSubmit = async () => {
  const newItem = {
    id: Math.floor(Math.random() * 100000),
    title: form.title,
    description: form.description,
  }
  try {
    items.push(newItem)
    localStorage.setItem('itemData', JSON.stringify(items))
    return router.push('/items')
  } catch (error) {
    console.error('Error on posting data:', error)
  }
}
</script>

<template>
  <RouterLink :to="`/items`" class="btn btn-green">Return to Items</RouterLink>
  <div>
    <h2>Create New Item</h2>
    <form @submit.prevent="handleSubmit">
      <label for="title">Title</label>
      <input v-model="form.title" type="text" id="title" name="title" placeholder="Title" />
      <label for="description">Description</label>
      <textarea v-model="form.description" id="description" name="description"> </textarea>
      <button type="submit" class="btn btn-green">Submit</button>
    </form>
  </div>
</template>

<style scoped>
div {
  max-width: 400px;
  width: 100%;
}
</style>
