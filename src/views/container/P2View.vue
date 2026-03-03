<template>
  <div class="p2-view">
    <h2>商家菜品管理</h2>

    <el-card class="add-form" shadow="hover">
      <template #header>添加新菜品</template>
      <el-form :model="newDish" label-width="60px">
        <el-form-item label="名称">
          <el-input v-model="newDish.name" placeholder="菜品名称" />
        </el-form-item>
        <el-form-item label="价格">
          <el-input-number v-model="newDish.price" :min="0" :precision="2" step="1" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="newDish.description" placeholder="描述" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="addDish">添加</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-table :data="dishes" border stripe style="width: 100%; margin-top: 20px;">
      <el-table-column prop="name" label="名称" width="150" />
      <el-table-column prop="price" label="价格" width="100">
        <template #default="{ row }">{{ row.price }}RMB</template>
      </el-table-column>
      <el-table-column prop="description" label="描述" />
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button size="small" type="primary" @click="startEdit(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="deleteDish(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="editDialogVisible" title="编辑菜品" width="30%">
      <el-form :model="editForm" label-width="60px">
        <el-form-item label="名称">
          <el-input v-model="editForm.name" />
        </el-form-item>
        <el-form-item label="价格">
          <el-input-number v-model="editForm.price" :min="0" :precision="2" step="1" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="editForm.description" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="editDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveEdit">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStore } from 'vuex'
import { ElMessage, ElMessageBox } from 'element-plus'

const store = useStore()
const dishes = computed(() => store.state.dishes)

const newDish = ref({ name: '', price: 0, description: '' })

function addDish() {
  if (!newDish.value.name || newDish.value.price <= 0) {
    ElMessage.warning('请填写完整信息')
    return
  }
  const dish = {
    id: Date.now(),
    name: newDish.value.name,
    price: newDish.value.price,
    description: newDish.value.description
  }
  store.commit('addDish', dish)
  newDish.value = { name: '', price: 0, description: '' }
  ElMessage.success('添加成功')
}

function deleteDish(id) {
  ElMessageBox.confirm('确定删除该菜品吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    store.commit('removeDish', id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const editDialogVisible = ref(false)
const editForm = ref({ id: null, name: '', price: 0, description: '' })

function startEdit(dish) {
  editForm.value = { ...dish }
  editDialogVisible.value = true
}

function saveEdit() {
  if (!editForm.value.name || editForm.value.price <= 0) {
    ElMessage.warning('请填写完整信息')
    return
  }
  store.commit('updateDish', editForm.value)
  editDialogVisible.value = false
  ElMessage.success('更新成功')
}
</script>

<style scoped>
.p2-view {
  padding: 20px;
}
.add-form {
  max-width: 400px;
  margin-bottom: 20px;
}
</style>