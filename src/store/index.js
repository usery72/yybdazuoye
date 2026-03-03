import { createStore } from 'vuex'

// 从 localStorage 读取初始数据
const savedDishes = localStorage.getItem('dishes')
const savedCart = localStorage.getItem('cart')

// 保存数据到 localStorage
function saveData(state) {
  localStorage.setItem('dishes', JSON.stringify(state.dishes))
  localStorage.setItem('cart', JSON.stringify(state.cart))
}

export default createStore({
  state: {
    dishes: savedDishes ? JSON.parse(savedDishes) : [
      { id: 1, name: '宫保鸡丁', price: 38, description: '微辣，花生米' },
      { id: 2, name: '鱼香肉丝', price: 32, description: '酸甜微辣' },
      { id: 3, name: '麻婆豆腐', price: 22, description: '麻辣' },
    ],
    cart: savedCart ? JSON.parse(savedCart) : []
  },
  mutations: {
    // 商家添加菜品
    addDish(state, dish) {
      state.dishes.push(dish)
      saveData(state)
    },
    // 商家删除菜品（同时从购物车中移除该菜品）
    removeDish(state, id) {
      const index = state.dishes.findIndex(d => d.id === id)
      if (index !== -1) state.dishes.splice(index, 1)
      // 同时从购物车中移除该菜品
      state.cart = state.cart.filter(item => item.id !== id)
      saveData(state)
    },
    // 商家更新菜品
    updateDish(state, updatedDish) {
      const index = state.dishes.findIndex(d => d.id === updatedDish.id)
      if (index !== -1) {
        state.dishes[index] = updatedDish
      }
      saveData(state)
    },
    // 用户加入购物车
    addToCart(state, dish) {
      const existing = state.cart.find(item => item.id === dish.id)
      if (existing) {
        existing.quantity++
      } else {
        state.cart.push({ ...dish, quantity: 1 })
      }
      saveData(state)
    },
    // 从购物车移除
    removeFromCart(state, id) {
      state.cart = state.cart.filter(item => item.id !== id)
      saveData(state)
    },
    // 修改购物车商品数量
    updateCartItemQuantity(state, { id, newQuantity }) {
      const item = state.cart.find(item => item.id === id)
      if (item) {
        if (newQuantity <= 0) {
          // 数量为0时移除
          state.cart = state.cart.filter(item => item.id !== id)
        } else {
          item.quantity = newQuantity
        }
      }
      saveData(state)
    },
    // 清空购物车
    clearCart(state) {
      state.cart = []
      saveData(state)
    }
  },
  getters: {
    // 购物车商品总件数
    cartTotal: state => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    // 购物车总价
    totalPrice: state => state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }
})