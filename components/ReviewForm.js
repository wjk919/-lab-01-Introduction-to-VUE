// 从Vue中解构所需API
const { reactive, toRefs } = Vue

// 定义评论表单组件
const reviewForm = {
    template:
        /*html*/
        `
    <form class="review-form" @submit.prevent="onSubmit">
        <h3>Leave a review</h3>
        <label for="name">Name:</label>
        <input id="name" v-model="name" required>

        <label for="review">Review:</label>
        <textarea id="review" v-model="review" required></textarea>

        <label for="rating">Rating:</label>
        <select id="rating" v-model.number="rating" required>
            <option>5</option>
            <option>4</option>
            <option>3</option>
            <option>2</option>
            <option>1</option>
        </select>

        <label for="recommend">Would you recommend this product?</label>
        <select id="recommend" v-model="recommend" required>
            <option>Yes</option>
            <option>No</option>
        </select>

        <button class="button" type="submit">Submit</button>
    </form>
    `,
    emits: ['review-submitted'],
    setup(props, { emit }) {
        const form = reactive({
            name: '',
            review: '',
            rating: null,
            recommend: ''
        })

        function onSubmit() {
            if (!form.name || !form.review || form.rating === null || !form.recommend) {
                alert('Review is incomplete. Please fill out every field.')
                return
            }
            emit('review-submitted', {
                name: form.name,
                review: form.review,
                rating: form.rating,
                recommend: form.recommend
            })
            // 重置表单
            form.name = ''
            form.review = ''
            form.rating = null
            form.recommend = ''
        }

        return {
            ...toRefs(form),
            onSubmit
        }
    }
}