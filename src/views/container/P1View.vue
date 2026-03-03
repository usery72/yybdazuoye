<template>
  <div class="p1-view">
    <h2>订单管理</h2>

    <el-input
      v-model="searchKeyword"
      placeholder="输入订单号或顾客姓名搜索"
      :prefix-icon="Search"
      clearable
      style="width: 300px; margin-bottom: 20px;"
      @input="filterOrders"
    />

    <el-table :data="filteredOrders" border stripe style="width: 100%">
      <el-table-column prop="orderNo" label="订单号" width="150" />
      <el-table-column prop="customer" label="顾客" width="120" />
      <el-table-column prop="total" label="金额" width="100">
        <template #default="{ row }">¥{{ row.total }}</template>
      </el-table-column>
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="statusTagType(row.status)" size="small">
            {{ row.status }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="time" label="下单时间" width="180" />
      <el-table-column label="操作" fixed="right" width="120">
        <template #default="{ row }">
          <el-button
            v-if="row.status !== '已取消'"
            type="danger"
            size="small"
            @click="cancelOrder(row.id)"
          >
            撤单
          </el-button>
          <span v-else>已撤单</span>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

// 假数据
const orders = ref([
  { id: 1, orderNo: '20240501001', customer: '张三', total: 98, status: '待处理', time: '2024-05-01 12:30' },
  { id: 2, orderNo: '20240501002', customer: '李四', total: 156, status: '已完成', time: '2024-05-01 13:45' },
  { id: 3, orderNo: '20240502001', customer: '王五', total: 79, status: '待处理', time: '2024-05-02 09:20' },
  { id: 4, orderNo: '20240502002', customer: '赵六', total: 220, status: '已取消', time: '2024-05-02 14:10' },
])

const searchKeyword = ref('')
const filteredOrders = ref([...orders.value])


function filterOrders() {
  const keyword = searchKeyword.value.trim().toLowerCase()
  if (!keyword) {
    filteredOrders.value = [...orders.value]
  } else {
    filteredOrders.value = orders.value.filter(
      order => order.orderNo.toLowerCase().includes(keyword) || order.customer.toLowerCase().includes(keyword)
    )
  }
}

function cancelOrder(id) {
  const order = orders.value.find(o => o.id === id)
  if (order && order.status !== '已取消') {
    order.status = '已取消'
    filterOrders()
    ElMessage.success(`订单 ${order.orderNo} 已撤单`)
  }
}

function statusTagType(status) {
  switch (status) {
    case '待处理': return 'warning'
    case '已完成': return 'success'
    case '已取消': return 'info'
    default: return ''
  }
}
</script>

<style scoped>
.p1-view {
  padding: 20px;
}
</style>