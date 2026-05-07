<template>
    <div>
        <div v-if="store" class="reportForm" style="margin-top: 32px">
            <div class="statistics cf">
                <div class="statistics_title">
                    <div>
                        <h1>{{ store.title }}</h1>
                    </div>
                </div>
                <div class="statistics_title">
                    <div>
                        <h3>填写结果</h3>
                    </div>
                    <div>
                        <span>填写时间</span>: <span>{{ created_at }}</span>
                    </div>
                </div>
                <el-divider></el-divider>
            </div>
            <Main :store="store" :setHeight="false" :preview="true" />
        </div>
        <div v-if="store2" class="reportForm" style="margin-top: 32px">
            <div class="statistics cf">
                <div class="statistics_title">
                    <div>
                        <span>{{ store.title }}</span>
                    </div>
                </div>
                <div class="statistics_title">
                    <div>
                        <span>填写结果</span>
                    </div>
                    <div>
                        <span>填写时间</span>: <span>{{ created_at }}</span>
                    </div>
                </div>
                <el-divider></el-divider>
            </div>
            <Main :store="store2" :setHeight="false" :preview="true" />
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
export default {
    components: {
        Main,
    },
    data() {
        return {
            // form: _.cloneDeep(questionSearchForm),
            store: null,
            store2: null,
            result_id: null,
            result_id2: null,
            isLoading: false,
            fillInDialogVisible: false,
            created_at: '',
        }
    },
    created() {
        if (this.$route.query.result_id) {
            this.result_id = this.$route.query.result_id.split(',')[0]
            this.result_id2 = this.$route.query.result_id.split(',')[1]
            service
                .showResult({
                    result_id: this.result_id,
                })
                .then((res) => {
                    if (res.code == 412) {
                        this.$message.error('结果不存在')
                        return
                    }
                    this.store = new QuestionStore(
                        {
                            ...res.data.wenjuan,
                            questions: res.data.result,
                        },
                        true
                    )
                    if (res.data.result_tags.length > 0) {
                        this.created_at = res.data.result_tags[0].created_at
                    }
                    console.log(this.created_at)
                })
            service
                .showResult({
                    result_id: this.result_id2,
                })
                .then((res) => {
                    if (res.code == 412) {
                        this.$message.error('结果不存在')
                        return
                    }
                    this.store2 = new QuestionStore(
                        {
                            ...res.data.wenjuan,
                            questions: res.data.result,
                        },
                        true
                    )
                    if (res.data.result_tags.length > 0) {
                        this.created_at = res.data.result_tags[0].created_at
                    }
                    console.log(this.created_at)
                })
        }
    },
}
</script>

<style lang="less" scoped>
#app {
    background: #000;
}
.reportForm {
    width: 70%;
    height: auto;
    margin: 0 auto;
    background: white;
}
.statistics_title {
    display: flex;
    justify-content: space-between;
    width: 100%;
    padding: 16px 32px;
}
.statistics_title > div {
    width: 50%;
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
</style>
