<template>
    <div>
        {{ title }}
        <ElButton :loading="loading" @click="clickHandler">点击请求</ElButton>
        <ElButton @click="cancelHandler">取消请求</ElButton>
    </div>
</template>

<script>
import { Button, Message } from 'gupo-components'
import { topics } from '@/api/cnode'
import { isFunction } from 'lodash'
export default {
    components: {
        ElButton: Button,
    },
    data() {
        return {
            loading: false,
            cancel: null,
        }
    },
    computed: {
        title() {
            return this.$route.name
        },
    },
    methods: {
        clickHandler() {
            this.sendAxios()
        },
        async sendAxios() {
            this.loading = true
            if (isFunction(this.cancel)) {
                this.cancel('取消请求')
            }
            const res = await topics({}, (c) => {
                this.cancel = c
            })
            this.loading = false
            this.cancel = null
            Message.success('请求成功')
        },
        cancelHandler() {
            if (isFunction(this.cancel)) {
                this.cancel('取消请求')
                this.loading = false
                Message.warning('请求已取消')
            }
        },
    },
}
</script>

<style></style>
