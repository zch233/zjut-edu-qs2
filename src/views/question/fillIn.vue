<template>
    <div style="height: 100%; padding: 0 64px; overflow-y: auto; background: white; margin: 16px">
        <div v-if="store">
            <div class="statistics cf">
                <h1 class="center">{{ store.title }}</h1>
                <!-- <el-divider></el-divider> -->
                <h3 style="margin: 0 50px">问卷详情：</h3>
            </div>
            <Main :store="store" :setHeight="false" ref="Main" />
            <div style="display: flex; justify-content: center; padding-bottom: 16px">
                <gupo-button type="primary" @click="fillIn">提交</gupo-button>
            </div>
        </div>
        <div v-else v-loading="isLoading" style="display: flex; justify-content: center; align-items: center; height: 100%"
            >加载中
        </div>
    </div>
</template>

<script>
import * as service from './service'
import Main from './layout/QuestionMain.vue'
import _ from 'lodash'
import QuestionStore from './store'
import { mapGetters } from 'vuex'

export default {
    // props: ['code'],
    components: {
        Main,
    },
    data() {
        return {
            store: null,
            isLoading: false,
            code: null,
            isSubmit: false,
            lastResultId: null,
            result_id: null
        }
    },
    computed: {
        ...mapGetters({
            userCode: 'code',
            resultId: 'resultId',
            fillInToken: 'fillInToken',
        }),
        newFillInToken() {
            return this.fillInToken || this.$route.query.token
        }
    },
    created() {
        // if (!this.$route.query.code) {
        //     this.code = 'ba8deef2-2798-4351-b97c-877a6c3334fe'
        // } else {
        this.code = this.$route.query.code || this.userCode
        this.result_id = this.$route.query.result_id || this.resultId
        console.log(this.resultId, '我是resultId');
        // }
        this.store = null
        let params = {
            code: this.code
        }
        service
            .show(params)
            .then(async (res) => {
                if (res.code == '200') {
                    this.store = new QuestionStore(res.data, true)
                    this.store.questions = this.store.questions.filter(v => !v.is_hidden)
                    const { data } = await service.getPrefill({ token: this.newFillInToken, question_id: res.data.questions.filter(item => item.is_prefill === 1).map(item => item.question_id) })
                    // const data = {
                    //     10523: [21931, 21930],
                    //     10524: "2023-08-15",
                    //     10525: 21933,
                    //     10526: "222222222222221122222"
                    // }
                    this.$nextTick(() => {
                        this.store.questions.forEach(item => {
                            if (data[item.question_id]) {
                                this.groupByQuestion(item, data[item.question_id])
                            }
                        })
                    })
                    if (this.result_id) {
                        const res = await service.showResult({
                            result_id: this.result_id
                        })
                        const resultData = {}
                        res.data.result.forEach((item, index) => {
                            if (item.type === 'checkbox') {
                                resultData[index] = item.options.map(opt => opt.uuid)
                            } else if (item.type === 'radio') {
                                resultData[index] = item.options[0] ? item.options[0].uuid : []
                            } else {
                                resultData[index] = item.input_value
                            }
                        })
                        console.log(resultData, '我是resultData');
                        this.$nextTick(() => {
                            this.store.questions.forEach((item, index) => {
                                if (resultData[index]) {
                                    this.groupByQuestion(item, resultData[index], 'uuid')
                                }
                            })
                        })
                    }
                    this.isLoading = false
                }
            })
    },
    methods: {
        groupByQuestion(question, answer, key = 'option_id') {
            if (question.type === "checkbox") {
                question.input_value = question.options.filter(item => answer.includes(item[key]))
            } else if (question.type === "radio") {
                question.input_value = question.options.find(item => (answer === item[key]))
            } else {
                question.input_value = answer
            }
            // return 
        },
        /** 提交填表 */
        fillIn() {
            // this.isSubmit = true
            // this.$message.

            this.$refs.Main.$refs.formRef.validate((valid) => {
                if (valid) {
                    service
                        .submit({
                            ...this.store.getAnswer(),
                            token: this.newFillInToken,
                        })
                        .then((res) => {
                            if (res.code === 200) {
                                this.$message.success('提交成功')
                                if (window.__MICRO_APP_ENVIRONMENT__) {
                                    window.microApp.dispatch({type: 'submit', data: res})
                                }
                                window.parent.postMessage({type: 'submit', data: res}, '*');
                                // this.isSubmit = false
                                // this.store.preview = false
                            } else {
                                this.$message.error(res.message)
                            }
                        })
                } else {
                    console.log('error submit!!');
                    this.$message.error('请检查填写内容')
                    return false;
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
::v-deep .questionItem .sure .left p {
    width: unset !important;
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
    text-align: left;
    font-size: 32px;
    margin: 16px 50px;
}
</style>
