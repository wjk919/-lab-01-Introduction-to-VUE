const { ref, computed } = Vue

const productDisplay = {
    template:
        /*html*/
        `
    <div class="product-display">
        <div class="product-container">
            <div class="product-image">
                <!-- 修复图片路径为相对路径 -->
                <img :src="image" class="product-image" alt="Product">
            </div>
        </div>
        <div class="product-info">
            <h1>{{ title }}</h1>
            <!-- 修正库存显示逻辑（基于选中变体的库存） -->
            <p v-if="selectedVariantQuantity > 10">In Stock</p>
            <p v-else-if="selectedVariantQuantity <= 10 && selectedVariantQuantity > 0">Almost out of Stock</p>
            <p v-else>Out of Stock</p>
            <p>Shipping: {{ shipping }}</p>
            <ul>
                <li v-for="detail in details">{{ detail }}</li>
            </ul>
            <div 
                v-for="(variant, index) in variants" 
                :key="variant.id" 
                @mouseover="updateVariant(index)"
                class="color-circle"
                :style="{ backgroundColor: variant.color }"
            ></div>
            <button 
                class="button" 
                @click="addToCart" 
                :disabled="!inStock" 
                :class="{ disabledButton: !inStock }"
            >
                Add To Cart
            </button>
            <review-list v-if="reviews.length" :reviews="reviews"></review-list>
            <review-form @review-submitted="addReview"></review-form>
        </div>
    </div>
    `,
    props: {
        premium: {
            type: Boolean,
            required: true
        }
    },
    emits: ['add-to-cart'],
    setup(props) {
        const product = ref('Boots')
        const brand = ref('SE 331')
        const details = ref([
            '50% cotton',
            '30% wool',
            '20% polyester'
        ])
        // 修复图片路径（确保与实际文件位置一致）
        const variants = ref([
            { id: 2234, color: 'green', image: './assets/images/socks_green.jpg', quantity: 50 },
            { id: 2235, color: 'blue', image: './assets/images/socks_blue.jpg', quantity: 0 }
        ])
        const selectedVariant = ref(0)
        const reviews = ref([])

        function addToCart() {
            this.$emit('add-to-cart', variants.value[selectedVariant.value].id)
        }

        function updateVariant(index) {
            selectedVariant.value = index
        }

        function addReview(review) {
            reviews.value.push(review)
        }

        // 新增：选中变体的库存计算属性
        const selectedVariantQuantity = computed(() => {
            return variants.value[selectedVariant.value].quantity
        })

        return {
            title: computed(() => `${brand.value} ${product.value}`),
            image: computed(() => variants.value[selectedVariant.value].image),
            inStock: computed(() => selectedVariantQuantity.value > 0),
            shipping: computed(() => props.premium ? 'Free' : '30'),
            details,
            variants,
            reviews,
            selectedVariantQuantity,  // 暴露选中变体库存
            addToCart,
            updateVariant,
            addReview
        }
    }
}