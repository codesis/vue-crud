<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
import router from '@/router'

const items = JSON.parse(localStorage.getItem('itemData') || '[]')
const itemId = Number(route.params.id)
const chosenItem = items.find((i: { id: number }) => i.id === itemId)

const form = reactive({
  title: chosenItem?.title || '',
  description: chosenItem?.description || '',
})

onMounted(async () => {
  let response
  try {
    localStorage.getItem(itemId.toString())
  } catch (error) {
    console.log('Error: ' + error + ' fetching item', response)
  }
})

const handleSubmit = async (itemId: number) => {
  const updateItem = {
    id: itemId,
    title: form.title,
    description: form.description,
  }

  try {
    items.map((item: { id: number; title: string; description: string }) => {
      if (item.id === itemId) {
        item.title = updateItem.title
        item.description = updateItem.description
      }
    })
    localStorage.setItem('itemData', JSON.stringify(items))
    return router.push('/items')
  } catch (error) {
    console.error('Error updating item', error)
  }
}
</script>
<template>
  <RouterLink :to="`/items`" class="btn btn-green">Return to Items</RouterLink>
  <div>
    <form @submit.prevent="handleSubmit(itemId)">
      <label for="title">Title</label>
      <input
        v-model="form.title"
        type="text"
        id="title"
        name="title"
        :placeholder="chosenItem?.title"
      />
      <label for="description">Description</label>
      <textarea
        v-model="form.description"
        id="description"
        name="description"
        :placeholder="chosenItem?.description"
      >
      </textarea>
      <button type="submit" class="btn btn-green">Submit</button>
    </form>
  </div>
</template>
