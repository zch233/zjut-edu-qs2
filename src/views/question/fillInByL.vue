<template>
    <div style="height: 100%; padding: 32px">
        <div v-if="store">
            <div class="statistics cf">
                <h2 class="center">{{ store.title }}</h2>
                <el-divider></el-divider>
            </div>
            <Main :store="store" :setHeight="false" :sort="store.sort" />
            <div style="display: flex; justify-content: center; padding-bottom: 16px">
                <div v-if="store.sort === store.questions.length - 1">
                    <gupo-button type="primary" @click="store.pre()">上一步</gupo-button>
                    <gupo-button type="primary" @click="fillIn">提交</gupo-button>
                </div>
                <div v-else-if="store.sort > 0">
                    <gupo-button type="primary" @click="store.pre()">上一步</gupo-button>
                    <gupo-button type="primary" @click="store.next()">下一步</gupo-button>
                </div>
                <div v-else>
                    <gupo-button type="primary" @click="store.next()">下一步</gupo-button>
                </div>
            </div>
        </div>
        <div v-else v-loading="isLoading" style="display: flex; justify-content: center; align-items: center; height: 100%"
            >加载中
        </div>
    </div>
</template>

<script>
import * as service from './service'
import Main from './layout/QuestionMainL.vue'
import _ from 'lodash'
import QuestionStore from './store'
export default {
    // props: ['code'],
    components: {
        Main,
    },
    data() {
        return {
            sort: 0,
            store: null,
            isLoading: false,
            code: null,
            isSubmit: false,
        }
    },
    created() {
        if (!this.$route.query.code) {
            this.code = 'ba8deef2-2798-4351-b97c-877a6c3334fe'
        } else {
            this.code = this.$route.query.code
        }
        this.store = null
        if (localStorage.getItem('store')) {
            this.store = new QuestionStore(JSON.parse(localStorage.getItem('store')), true, this)
            this.isLoading = false
        } else {
            service
                .show({
                    code: this.code,
                })
                .then((res) => {
                    if (res.code == '200') {
                        this.store = new QuestionStore(res.data, true, this)
                        _.remove(this.store.questions, (e) => {
                            return e.type == 'tab'
                        })
                        this.isLoading = false
                    }
                })
        }
    },
    methods: {
        /** 提交填表 */
        fillIn() {
            // this.isSubmit = true
            // this.$message.
            service.submit(this.store.getAnswer()).then((res) => {
                if (res.code == '200') {
                    this.$message.success('提交成功')
                    // this.isSubmit = false
                    // this.store.preview = false
                }
            })
        },
        // /** 打开填报对话框 */
        // openFillInDialog(row) {
        //     this.store = null
        //     this.fillInDialogVisible = true
        //     // debugger
        //     service
        //         .showResult({
        //             result_id: row.id,
        //         })
        //         .then((res) => {
        //             if (res.code == '200') {
        //                 this.store = new QuestionStore(
        //                     {
        //                         ...res.data.wenjuan,
        //                         questions: res.data.result,
        //                     },
        //                     true
        //                 )
        //                 this.isLoading = false
        //             }
        //         })
        // },
    },
}
</script>

<style lang="less" scoped>
.card {
    padding: 16px;
    margin: 16px;
    background: white;
}

.search-form {
    display: flex;
}

::v-deep .result-modal {
    width: calc(100% - 30%) !important;
    height: calc(100% - 32px);
    margin: 16px auto !important;
    overflow-y: auto;

    .el-dialog__body {
        height: calc(100% - 124px);
        padding: 8px 20px;
    }
}

.center {
    text-align: center;
}
</style>
