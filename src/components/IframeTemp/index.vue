<template>
    <el-tabs :value="activeName" class="iframe-tabs">
        <el-tab-pane :name="item.path" v-for="item in iframeList" :key="item.path">
            <iframe :src="item.meta.iframeUrl" :key="item.path" :frameborder="0" width="100%" height="100%"></iframe>
        </el-tab-pane>
    </el-tabs>
</template>

<script>
import { mapState } from 'vuex'
import { Tabs, TabPane } from 'gupo-components'
export default {
    name: 'IframeTemp',
    components: {
        ElTabs: Tabs,
        ElTabPane: TabPane,
    },
    computed: {
        ...mapState({
            iframeList: (state) => state.iframe.iframeList,
        }),
        activeName() {
            return this.$route.path
        },
    },
    methods: {},
}
</script>

<style lang="less" scoped>
.iframe-tabs {
    width: 100%;
    height: 100%;

    /deep/ .el-tabs__header {
        display: none;
    }

    /deep/ .el-tabs__content {
        width: 100%;
        height: 100%;

        .el-tab-pane {
            width: 100%;
            height: 100%;
        }
    }
}
</style>
