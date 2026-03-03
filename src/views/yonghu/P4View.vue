<template>
  <div class="p4-view">
    <h2>购物车</h2>

    <el-empty v-if="cart.length === 0" description="购物车空空如也">
      <el-button type="primary" @click="$router.push('/b/p3')">去点菜</el-button>
    </el-empty>

    <div v-else>
      <el-table :data="cart" border stripe style="width: 100%" :show-header="false">
        <el-table-column prop="name" label="菜品" width="150" />
        <el-table-column prop="price" label="单价" width="80">
          <template #default="{ row }">¥{{ row.price }}</template>
        </el-table-column>
        <el-table-column label="数量" width="150">
          <template #default="{ row }">
            <el-input-number
              v-model="row.quantity"
              :min="1"
              size="small"
              @change="updateQuantity(row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="小计" width="100">
          <template #default="{ row }">¥{{ row.price * row.quantity }}</template>
        </el-table-column>
        <el-table-column label="操作" width="100">
          <template #default="{ row }">
            <el-button type="danger" size="small" @click="removeItem(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="cart-total">
        总计：<span style="color: #f60; font-size: 1.5em;">¥{{ totalPrice }}</span>
      </div>

      <div class="cart-actions">
        <el-button type="danger" @click="clearCart">清空购物车</el-button>
        <el-button type="success" @click="checkout">去结算</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import { ElMessage, ElMessageBox } from 'element-plus'

const store = useStore()
const cart = computed(() => store.state.cart)
const totalPrice = computed(() => store.getters.totalPrice)

function updateQuantity(item) {
  store.commit('updateCartItemQuantity', { id: item.id, newQuantity: item.quantity })
}

function removeItem(id) {
  store.commit('removeFromCart', id)
  ElMessage.success
}

function clearCart() {
  ElMessageBox.confirm('确定清空购物车吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    store.commit('clearCart')
    ElMessage.success('购物车已清空')
  }).catch(() => {})
}

function checkout() {
  ElMessage.success
}
</script>

<style scoped>
.p4-view {
  padding: 20px;
}
.cart-total {
  text-align: right;
  margin: 20px 0;
}
.cart-actions {
  display: flex;
  justify-content: space-between;
}
</style>