<template>
    <section class="app-main">
        <!-- <div class="breadcrumb-container">
            <span class="label">当前位置：</span>
            <breadcrumb />
        </div> -->
        <!-- <div class="tags-view-bar">
            <TagsView />
        </div> -->
        <div class="router-main">
            <transition name="fade-transform" mode="out-in">
                <keep-alive :include="cachedViews">
                    <router-view :key="routeKey" />
                </keep-alive>
            </transition>
            <IframeTemp v-show="IframeTempShow" />
        </div>
    </section>
</template>

<script>
import Breadcrumb from '@/components/Breadcrumb'
// import TagsView from './TagsView/index'
import IframeTemp from '@/components/IframeTemp/index'
import { mapState } from 'vuex'
import { findIndex } from 'lodash'
export default {
    name: 'AppMain',
    components: {
        Breadcrumb,
        // TagsView,
        IframeTemp,
    },
    computed: {
        ...mapState({
            iframeList: (state) => state.iframe.iframeList,
        }),
        cachedViews() {
            return this.$store.state.tagsView.cachedViews
        },
        routeKey() {
            return this.$route.path
        },
        IframeTempShow() {
            return findIndex(this.iframeList, { path: this.routeKey }) > -1
        },
    },
}
</script>

<style lang="less" scoped>
.app-main {
    position: relative;
    display: flex;
    width: 100%;
    height: 100%;
    background-color: #f5f6f8;
    flex-direction: column;

    .breadcrumb-container {
        display: flex;
        padding-left: 16px;
        background-color: #fff;
        flex: 0 0 auto;
        align-items: center;

        .label {
            font-size: 14px;
            color: #666;
        }
    }

    .tags-view-bar {
        flex: 0 0 auto;
    }

    .router-main {
        flex: 1 1;
        height: 100%;
        // margin: 25px;
    }
}
</style>
