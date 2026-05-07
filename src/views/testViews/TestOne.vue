<template>
    <div
        >{{ title }}
        <!-- <TestModel /> -->
    </div>
</template>

<script>
// const TestModel = () => import('comApp/TestModel')
export default {
    data() {
        return {}
    },
    components: {
        // TestModel,
    },
    mounted() {},
    methods: {},
    computed: {
        title() {
            return this.$route.name
        },
    },
}
</script>

<style></style>
