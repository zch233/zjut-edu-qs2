<template>
    <div class="auth">
        <!-- <img src="@/assets/images/authLoading.gif" alt="" /> -->
        <p>正在努力加载中</p>
    </div>
</template>

<script>
// import { getCenterList } from '@/api/User'

export default {
    name: 'auth',
    data() {
        return {}
    },
    computed: {
        token() {
            return this.$route.query?.token
        },
    },
    mounted() {
        this.init()
    },
    methods: {
        async init() {
            this.$router.replace(decodeURIComponent(this.$route.query.redirect || '/'))
        },
    },
}
</script>

<style lang="less" scoped>
.auth {
    display: flex;
    width: 100%;
    height: 100%;
    justify-content: center;
    align-items: center;
    flex-direction: column;

    img {
        width: 400px;
    }

    p {
        font-size: 18px;
        color: #ccc;
    }
}
</style>
