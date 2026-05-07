<template>
    <div>
        {{ value }}
        <el-divider />
    </div>
</template>

<script>
import _ from 'lodash'
export default {
    props: {
        item: {
            type: Object,
        },
    },
    data() {
        return {
            value: 1,
        }
    },
    created() {
        // debugger
        if (this.item.input_value) {
            this.value = this.item.input_value
        } else if (Array.isArray(this.item.options)) {
            this.value = this.item.options.map((o) => o.input_value || o.text).join(',')
        } else if (_.isObject(this.item.options)) {
            this.value = this.item.options.input_value || this.item.options.text
        }
    },
}
</script>

<style lang="less" scoped>
.el-divider--horizontal {
    margin: 0;
}
</style>
