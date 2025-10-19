const { createApp, ref } = Vue

const app = createApp({
    setup() {
        const cart = ref([])
        const premium = ref(true)
        // 新增：产品详情数据（传递给ProductDetails组件）
        const details = ref([
            '50% cotton',
            '30% wool',
            '20% polyester'
        ])

        function updateCart(productId) {
            cart.value.push(productId)
        }

        // 暴露details给模板
        return {
            cart,
            premium,
            details,
            updateCart
        }
    }
})

// 注册所有组件
app.component('product-display', productDisplay)
app.component('review-form', reviewForm)
app.component('review-list', reviewList)
app.component('product-details', productDetails)  // 注册ProductDetails组件

app.mount('#app')