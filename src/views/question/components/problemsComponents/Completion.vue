<template>
    <div>
        <el-input size="small" :class="{ default: true, disabled }" :readonly="disabled" v-model="item.input_value" />
    </div>
</template>

<script>
export default {
    props: ['item', 'disabled'],
    data() {
        return {
            count: 1,
        }
    },
}
</script>

<style lang="less" scoped>
.default {
    width: 400px;
    margin-left: 16px;
}
.disabled {
    margin-left: 0;
}
</style>
