<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import Item from '../components/TheItem.vue'

let items = JSON.parse(localStorage.getItem('itemData') || '[]')

onMounted(async () => {
  try {
    items = localStorage.getItem('itemData')
      ? [JSON.parse(localStorage.getItem('itemData') as string)]
      : []
  } catch (error) {
    console.error('Error fetching jobs:', error)
  }
})
</script>
<template>
  <div class="center-container">
    <h1 v-if="items.length">All Items</h1>
    <h1 v-else>No items found</h1>
    <RouterLink :to="`/`" class="btn btn-blue">Go to Home</RouterLink>
    <RouterLink :to="`/items/create`" class="btn btn-green">Add Item</RouterLink>
    <br />
    <br />
    <ul>
      <li v-for="item in items" :key="item.id">
        <Item :item="item" />
      </li>
    </ul>
  </div>
</template>
