<template>
    <div v-if="store" class="reportForm" :class="{ noClick: $route.path === '/resultMain' }">
        <div class="statistics cf">
            <div class="statistics_title">
                <div>
                    <h1 style="margin-bottom: 0">{{ store.title }}</h1>
                </div>
            </div>
            <div class="statistics_title">
                <!-- <div>
                    <h3 style="margin: 0">{{ patient }}填写结果:</h3>
                </div> -->
                <div>
                    <span>评估结果: {{ eval_result }}</span>
                    <span>评定人员: {{ user || '无' }}</span>
                    <span>问卷提交时间: {{ created_at || '无' }}</span>
                    <span>问卷得分: {{ score ? score : (store.evaluation.score ? store.evaluation.score : '--') }}</span>
                </div>
            </div>
            <!-- <el-divider></el-divider> -->
        </div>
        <Main :disabled="true" :store="store" :setHeight="false" />

        <div v-if="store.evaluations && (store.evaluations.length != 0)" style="margin: 0 32px">
            <h3 style="margin: 0; margin-bottom: 8px">评定分级</h3>
            <div v-for="(item, index) in store.evaluations" :key="index">
                <span>{{ item.result }}</span>
                :
                <span>总分{{ item.min_score }}到{{ item.max_score }}</span
                >为{{ item.descpt }}
            </div>
        </div>
    </div>
</template>

<script>
// import { questionSearchForm } from './store'
import { findResult } from './service'
import * as service from './service'
import Main from './layout/QuestionMain.vue'
import QuestionStore from './store'
import _ from 'lodash'
import { mapGetters } from 'vuex'
export default {
    props: ['code'],
    components: {
        Main,
    },
    beforeRouteEnter(to, from, next) {
        if (to.query.result_mode === 'xs') {
            next({name: 'XSFillIn', query: to.query})
            return
        }
        next()
    },
    data() {
        return {
            // form: _.cloneDeep(questionSearchForm),
            store: null,
            result: null,
            resultId2: null,
            isLoading: false,
            fillInDialogVisible: false,
            created_at: '',
            user: '', // 评定人员
            patient: '', // 患者姓名
            score: '', // 得分
            eval_result: ''
        }
    },
    computed: {
        ...mapGetters({
            resultId: 'resultId',
        }),
    },
    created() {
        // debugger
        this.resultId2 =  this.$route.query.result_id || this.resultId
        if (this.resultId2) {
            service
                .showResult({
                    result_id: this.resultId2,
                })
                .then((res) => {
                    if (res.code == 412) {
                        this.$message.error('结果不存在')
                    }
                    this.store = new QuestionStore(
                        {
                            ...res.data.wenjuan,
                            evaluations: res.data.evaluations,
                            evaluation: res.data.evaluation,
                            questions: res.data.result,
                        },
                        true
                    )
                    this.store.preview = true
                    this.eval_result = res.data.evaluation.eval_result
                    if (res.data.result_tags?.length > 0) {
                        // this.created_at = res.data.result_tags[0].created_at
                        this.created_at = res.data.wenjuan.finished_at
                        res.data.result_tags.forEach(item => {
                            // this.created_at = item.created_at
                            switch (item.code){
                                case 'answer_name': {
                                    this.user = item.name
                                    break;
                                }
                                case 'target_name': {
                                    // this.created_at = item.created_at
                                    this.patient = item.name
                                    break;
                                }
                                case 'answer_score': {
                                    this.score = item.name
                                }
                            }
                        })
                    }
                })
        }
    },
}
</script>

<style lang="less" scoped>
::v-deep .questionItem .sure .left p {
    width: unset !important;
}
#app {
    background: #000;
}
.reportForm {
    padding-bottom: 32px;
    // width: 70%;
    margin: 16px;
    height: 100%;
    background: white;
    overflow-y: auto;
}
.statistics_title {
    display: flex;
    justify-content: space-between;
    width: 100%;
    padding: 16px 32px;
}
.statistics_title > div:first-child {
    width:25%
}
.statistics_title > div:last-child {
    width:75%;
    span {
        margin-right: 60px;
    }
}

.questionMins {
    // padding: 0 8px;
    .questionItem {
        margin-bottom: 0;
    }
}
.el-divider--horizontal {
    margin: 8px 0;
}

::v-deep .el-checkbox__label {
    font-weight: 400;
}
</style>
