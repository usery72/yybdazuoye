<template>
  <div class="p3-view">
    <h2>点菜</h2>

    <el-input
      v-model="searchKeyword"
      placeholder="搜索菜品名称或描述"
      :prefix-icon="Search"
      clearable
      style="width: 300px; margin-bottom: 20px;"
    />

    <el-row :gutter="20">
      <el-col v-for="dish in filteredDishes" :key="dish.id" :xs="24" :sm="12" :md="8" :lg="6">
        <el-card class="dish-card" shadow="hover">
          <h3>{{ dish.name }}</h3>
          <p class="price">{{ dish.price }}RMB</p >
          <p class="desc">{{ dish.description }}</p >
          <el-button type="primary" size="small" @click="addToCart(dish)">加入购物车</el-button>
        </el-card>
      </el-col>
    </el-row>

    <div class="cart-summary">
      <el-badge :value="cartTotal" :hidden="cartTotal === 0">
        <el-button type="warning" @click="$router.push('/b/p4')">去购物车</el-button>
      </el-badge>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStore } from 'vuex'
import { Search } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const store = useStore()
const dishes = computed(() => store.state.dishes)
const cartTotal = computed(() => store.getters.cartTotal)

const searchKeyword = ref('')
const filteredDishes = computed(() => {
  const keyword = searchKeyword.value.trim().toLowerCase()
  if (!keyword) return dishes.value
  return dishes.value.filter(dish =>
    dish.name.toLowerCase().includes(keyword) ||
    (dish.description && dish.description.toLowerCase().includes(keyword))
  )
})

function addToCart(dish) {
  store.commit('addToCart', dish)
  ElMessage.success(`「${dish.name}」已加入购物车`)
}
</script>

<style scoped>
.p3-view {
  padding: 20px;
}
.dish-card {
  margin-bottom: 20px;
  text-align: center;
}
.price {
  color: #f60;
  font-weight: bold;
  font-size: 1.2em;
}
.desc {
  color: #666;
  font-size: 0.9em;
  height: 40px;
}
.cart-summary {
  margin-top: 20px;
  text-align: right;
  position: sticky;
  bottom: 20px;
}
</style>