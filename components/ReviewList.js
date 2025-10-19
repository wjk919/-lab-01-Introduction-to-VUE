// 从Vue中解构所需API
const { ref } = Vue

// 定义评论列表组件
const reviewList = {
    template:
        /*html*/
        `
    <div class="review-container">
        <h3>Reviews:</h3>
        <ul>
            <li v-for="(review, index) in reviews" :key="index">
                <p>{{ review.name }} gave this {{ review.rating }} stars</p>
                <p>"{{ review.review }}"</p>
                <p>Recommend: {{ review.recommend }}</p>
                <hr>
            </li>
        </ul>
    </div>
    `,
    props: {
        reviews: {
            type: Array,
            required: true,
            validator: (value) => {
                return value.every(item =>
                    item.name && item.review && item.rating !== null && item.recommend
                )
            }
        }
    },
    setup(props) {
        return {
            reviews: props.reviews
        }
    }
}