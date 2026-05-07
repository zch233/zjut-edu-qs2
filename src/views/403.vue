<template>
    <div class="flex flex-col justify-center page-container">
        <div class="text-center">
            <!-- <img src="~@src/assets/images/404.svg" alt="" /> -->
        </div>
        <div class="text-center">
            <h1 class="text-base text-gray-500">抱歉，你无权访问该页面,请联系管理员</h1>
            <n-button type="info" @click="goHome">返回登录</n-button>
        </div>
    </div>
</template>

<script>
function goHome() {
    if (process.env.NODE_ENV === 'production') {
        window.location.href = `https://release.group-ds.com/bmo-auth-pc-gupo/#/auth/login`;
    } else {
        window.location.href = `https://demo.group-ds.com/bmo-auth-pc/#/auth/login`;
    }
}
</script>

<style lang="less" scoped>
.page-container {
    width: 100%;
    height: 100vh;
    padding: 50px 0;
    border-radius: 4px;

    .text-center {
        h1 {
            padding: 20px 0;
            color: #666;
        }
    }

    img {
        width: 350px;
        margin: 0 auto;
    }
}
</style>
