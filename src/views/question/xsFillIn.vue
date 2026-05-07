<template>
    <section class="xsFillIn" v-loading="loading">
        <div class="xsFillIn-header">{{ info.title || '问卷' }}</div>
        <ul class="xsFillIn-list">
            <li class="xsFillIn-list-item" :class="{disabled: result_id}" v-for="(item, index) in questions" :key="index">
                <p class="title" :class="{required: item.is_required}">{{ index + 1 }}.{{ item.title }}</p>
                <div class="option">
                    <component :is="componentMap[item.type]" :options="item.options" :question="item" @change="handleQuestionChange($event, item)" />
                </div>
            </li>
        </ul>
        <div class="xsFillIn-footer">
            <p class="score" v-if="totalScore">得分：{{totalScore}} 分</p>
            <gupo-button v-if="result_id" type="primary" @click="back">返回</gupo-button>
            <div v-else>
                <gupo-button type="primary" plain @click="gotoHistory">查看历史记录</gupo-button>
                <gupo-button type="primary" @click="submit">确认</gupo-button>
            </div>
        </div>
    </section>
</template>

<script>
import OptionRadio from '@/views/question/components/options/OptionRadio.vue';
import OptionSelect from '@/views/question/components/options/OptionSelect.vue';
import OptionTextarea from '@/views/question/components/options/OptionTextarea.vue';
import { show, showResult, submit } from '@/views/question/service';

export default {
    name: 'XSFillIn',
    components: { OptionTextarea, OptionSelect, OptionRadio },
    computed: {
        code() {
            return this.$route.query.code || this.$store.getters.code
        },
        result_id() {
            return this.$route.query.result_id || this.$store.getters.resultId
        },
        fillInToken() {
            return this.$route.query.token || this.$store.getters.fillInToken
        },
        submitAnswer() {
            return Object.values(this.answer).filter(Boolean)
        },
        totalScore() {
            return this.submitAnswer.reduce((a,b ) => a.concat(Number(b.is_accumulate) === 1 ? (b.options || []).sort((a,b) => b.score - a.score).slice(0,1) : (b.options || [])), []).reduce((a,b) => a+(b.score || 0), 0)
        }
    },
    data() {
        return {
            loading: false,
            questions: [],
            questionsOrigin: [],
            info: {},
            answer: {},
            componentMap: {
                radio: OptionRadio,
                checkbox: OptionSelect,
                textarea: OptionTextarea,
                text: OptionTextarea,
            },
        }
    },
    mounted() {
        this.init()
    },
    methods: {
        async init() {
            if (this.result_id) {
                await this.getResult()
            } else {
                await this.show()
            }
        },
        async show() {
            this.loading = true
            const {data, code, message} = await show({code: this.code})
            if (code !== 200) {
                this.$message.error(message||'获取错误')
                throw '获取错误'
            }
            const {questions, ...info} = data
            this.questionsOrigin = questions
            this.questions = this.questionsOrigin.filter(v => v.is_hidden === 0)
            /* 临时代码 */
            if (this.code === 'acne-triage') {
                this.questionsOrigin.map(v => {
                    if (['月经量情况', '月经周期'].includes(v.title)) {
                        v.is_hidden = 1
                    }
                })
                this.questions = this.questionsOrigin.filter(v => v.is_hidden === 0)
            }
            /* end */
            this.info = info
            this.loading = false
        },
        async handleQuestionChange(answerValue, question) {
            this.answer = {
                ...this.answer,
                [question.uuid]: answerValue && {
                    ...question,
                    input_value: typeof answerValue === 'object' ? '' : answerValue,
                    options: typeof answerValue === 'object' ? [].concat(answerValue) : [],
                }
            }
            /* 临时代码 */
            if (this.code === 'acne-triage') {
                console.warn(answerValue, question);
                if (question.title === '性别') {
                    this.questionsOrigin.map(v => {
                        if (['月经量情况', '月经周期'].includes(v.title)) {
                            v.is_hidden = answerValue.text === '男' ? 1 : 0
                        }
                    })
                    if (answerValue.text === '男') {
                        this.questionsOrigin.filter(v => ['月经量情况', '月经周期'].includes(v.title)).map(v => {
                            this.answer[v.uuid] = undefined
                        })
                    }
                }
                this.questions = this.questionsOrigin.filter(v => v.is_hidden === 0)
            }
            /* end */
        },
        async submit() {
            this.validate()
            const submitData = {...this.$route.query, ...this.info, token: this.fillInToken, questions: this.submitAnswer}
            this.sendMessage({ type: 'questionnaireBeforeSubmit', data: submitData })
            this.loading = true
            const {data, code, message} = await submit(submitData).finally(() => this.loading = false)
            if (code !== 200) {
                this.$message.error(message||'提交错误')
                throw '提交错误'
            }
            this.sendMessage({ type: 'questionnaireSubmit', data: { ...submitData, ...data } })
            this.$message.success('提交成功')
        },
        back() {
            this.sendMessage({ type: 'questionnaireBack' })
        },
        async gotoHistory() {
            this.sendMessage({ type: 'questionnaireHistory' })
        },
        async getResult() {
            this.loading = true
            const {data} = await showResult({...this.$route.query})
            this.questions = data.result
            this.info = data.wenjuan
            this.loading = false
        },
        validate() {
            if (this.questions.filter(v => v.is_required).length !== this.submitAnswer.filter(v => v.is_required).length) {
                this.$message.error('请填写完整再提交')
                throw '提交错误'
            }
        },
        sendMessage(data) {
            window.parent.postMessage(data, '*');
            if (window.__MICRO_APP_ENVIRONMENT__) {
                window.microApp.dispatch(data)
            }
        }
    }
}
</script>

<style scoped lang="less">
.xsFillIn {
    height: 100%;
    background-color: #fff;
    color: #1C1C1C;
    display: flex;
    flex-direction: column;
    &-header {
        font-size: 30px;
        background-image: url("../../assets/images/fillIn3_bg.png");
        background-repeat: no-repeat;
        background-size: cover;
        text-align: center;
        padding: 32px 0;
    }
    &-list {
        flex: 1;
        font-size: 14px;
        padding: 10px 40px;
        overflow-y: auto;

        &-item {
            list-style: none;
                &.disabled {
                    pointer-events: none;
                    /deep/.el-radio__input, /deep/.el-checkbox__input {
                        display: none;
                    }
                    /deep/.el-radio__label, /deep/.el-checkbox__label {
                        padding-left: 0;
                    }
                }
            > .title {
                background-color: #EAF6FF;
                display: inline-block;
                padding: 10px 20px;
                border-radius: 4px;
                margin: 20px 0;
                &.required {
                    position: relative;
                    &::before {
                        content: '*';
                        position: absolute;
                        left: 12px;
                        top: 12px;
                        color: #c03;
                    }
                }
            }
            /deep/.descpt {
                font-size: 12px;
                color: #666;
                margin-top: 4px;
                display: block;
            }
        }
    }
    &-footer {
        margin-top: auto;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding: 0 30px 30px;
        .score {
            font-size: 18px;
            font-weight: bold;
            width: 6em;
        }
    }
}
</style>
