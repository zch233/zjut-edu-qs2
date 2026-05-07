<template>
    <div style="height: 100%; padding: 0 32px; overflow-y: auto; background: white">
        <div  v-loading="isLoading2">
            <div v-if="store">
                <div class="statistics cf">
                    <h2 class="center">{{ store.title }}</h2>
                    <el-divider></el-divider>
                </div>
                <Main :store="store" :setHeight="false" />
            </div>
            <div v-else v-loading="isLoading" style="display: flex; justify-content: center; align-items: center; height: 100%"
                >加载中
            </div>
            <div v-if="store2">
                <div class="statistics cf">
                    <h2 class="center">{{ store2.title }}</h2>
                    <el-divider></el-divider>
                </div>
                <Main :store="store2" :setHeight="false" />
                <!-- <div style="display: flex; justify-content: center; padding-bottom: 16px">
                <gupo-button type="primary" @click="fillIn">提交</gupo-button>
            </div> -->
            </div>
            <div v-else v-loading="isLoading" style="display: flex; justify-content: center; align-items: center; height: 100%"
                >加载中
            </div>
            <div style="display: flex; justify-content: center; padding-bottom: 16px">
                <gupo-button type="primary" @click="fillIn">提交</gupo-button>
            </div>
        </div>
    </div>
</template>

<script>
import * as service from './service'
import Main from './layout/QuestionMain.vue'
import _ from 'lodash'
import QuestionStore from './store'
export default {
    // props: ['code'],
    components: {
        Main,
    },
    data() {
        return {
            store: null,
            store2: null,
            isLoading: false,
            isLoading2: false,
            code: null,
            code2: null,
            isSubmit: false,
        }
    },
    created() {
        if (!this.$route.query.code) {
            this.code = 'ba8deef2-2798-4351-b97c-877a6c3334fe'
        } else {
            this.code = this.$route.query.code.split(',')[0]
            this.code2 = this.$route.query.code.split(',')[1]
        }
        this.store = null
        this.store2 = null
        Promise.all([
            service.show({
                code: this.code,
            }),
            service.show({
                code: this.code2,
            }),
        ]).then(([res1, res2]) => {
            console.log(res1, res2)
            // debugger
            if (res1.code == '200') {
                this.store = new QuestionStore(res1.data, true)
            }
            if (res2.code == '200') {
                this.store2 = new QuestionStore(res2.data, true)
            }
            this.isLoading = false
        })
        // service
        //     .show({
        //         code: this.code,
        //     })
        //     .then((res) => {
        //         if (res.code == '200') {
        //             this.store = new QuestionStore(res.data, true)
        //             this.isLoading = false
        //         }
        //     })
        // service
        //     .show({
        //         code: this.code2,
        //     })
        //     .then((res) => {
        //         if (res.code == '200') {
        //             this.store2 = new QuestionStore(res.data, true)
        //             this.isLoading = false
        //         }
        //     })
    },
    methods: {
        /** 提交填表 */
        fillIn() {
            // this.isSubmit = true
            // this.$message.
            // service.submit(this.store.getAnswer()).then((res) => {
            //     if (res.code == '200') {
            //         this.$message.success('提交成功')
            //         // this.isSubmit = false
            //         // this.store.preview = false
            //     }
            // })
            this.isLoading2 = true
            Promise.all([service.submit(this.store.getAnswer()), service.submit(this.store2.getAnswer())]).then(
                ([res1, res2]) => {
                    if (res1.code == '200' && res2.code == '200') {
                        this.$message.success('提交成功')
                        return
                    }
                    if (res1.code != 200) {
                        this.$message.error(res1.message)
                    }
                    if (res2.code != 200) {
                        this.$message.error(res2.message)
                    }
                    this.isLoading2 = false
                }
            )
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
::v-deep .center {
    text-align: left !important;
}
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
