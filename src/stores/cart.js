import { ref, computed } from 'vue'

// Shared cart store
const cartItems = ref([])
const isCartOpen = ref(false)

const cartCount = computed(() => 
  cartItems.value.reduce((total, item) => total + item.quantity, 0)
)

const cartTotal = computed(() =>
  cartItems.value.reduce((total, item) => total + (item.price * item.quantity), 0)
)

const addToCart = (product) => {
  const existingItem = cartItems.value.find(item => item.id === product.id)
  
  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cartItems.value.push({
      ...product,
      quantity: 1
    })
  }
}

const removeFromCart = (productId) => {
  cartItems.value = cartItems.value.filter(item => item.id !== productId)
}

const updateQuantity = (productId, quantity) => {
  const item = cartItems.value.find(item => item.id === productId)
  if (item) {
    item.quantity = Math.max(1, quantity)
  }
}

export { cartItems, isCartOpen, cartCount, cartTotal, addToCart, removeFromCart, updateQuantity }
