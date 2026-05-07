<template>
    <div class="Preview"> 8888 </div>
</template>
<script>
export default {
    data() {
        return {}
    },
    created() {},
}
</script>
<style lang="less" scoped>
.cf {
    zoom: 1;
}

.cf::after {
    display: block;
    height: 0;
    clear: both;
    font-size: 0;
    content: '.';
    visibility: hidden;
}
</style>
