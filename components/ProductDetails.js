// 从Vue中解构需要的API
const { ref } = Vue

// 定义产品详情组件
const productDetails = {
    template:
        /*html*/
        `
    <div style="padding: 0 20px 20px; max-width: 1200px; margin: 0 auto;">
        <h3>Product Details</h3>
        <ul>
            <li v-for="detail in details" :key="detail">{{ detail }}</li>
        </ul>
    </div>
    `,
    props: {
        details: {
            type: Array,
            required: true,
            validator: (value) => {
                return value.every(item => typeof item === 'string')
            }
        }
    },
    setup(props) {
        return {
            details: props.details
        }
    }
}