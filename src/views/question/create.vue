<template>
    <div style="height: 100%">
        <div style="height: 100%" v-loading="isLoading">
            <div class="question" v-if="store">
                <div style="height: 100%">
                    <!-- 问卷头部 -->
                    <div class="statistics cf">
                        <div class="left">{{ store.title }}</div>
                        <div class="right">
                            <gupo-button
                                v-if="$route.query.isSide !== '1'"
                                type="primary"
                                size="small"
                                plain
                                @click="handleIngredientSettings"
                                >成分报告</gupo-button
                            >
                            <gupo-button
                                v-if="$route.query.isSide !== '1'"
                                type="primary"
                                size="small"
                                plain
                                @click="handleSettings"
                                >评估报告</gupo-button
                            >
                            <gupo-button
                                v-if="$route.query.isSide !== '1'"
                                type="primary"
                                size="small"
                                plain
                                @click="handleQuestionSetting"
                                >问卷设置</gupo-button
                            >
                            <gupo-button type="primary" size="small" plain @click="preview">预览</gupo-button>
                            <template v-if="store.status_code === 'published'">
                                <gupo-button type="primary" size="small" @click="editVisible = true">编辑</gupo-button>
                            </template>
                            <template v-else>
                                <gupo-button
                                    type="primary"
                                    size="small"
                                    @click="save(true)"
                                    v-loading.fullscreen.lock="fullscreenLoading"
                                    >保存</gupo-button
                                >
                                <gupo-button type="primary" size="small" @click="releaseVisible = true"> 发布 </gupo-button>
                            </template>

                            <!-- <gupo-button
                                type="primary"
                                size="small"
                                @click="localSave"
                                v-loading.fullscreen.lock="fullscreenLoading"
                                >本地保存</gupo-button
                            > -->
                            <el-select
                                v-if="$route.query.isSide !== '1'"
                                v-model="currentVersion"
                                placeholder="请选择"
                                size="small"
                                style="padding-left: 10px"
                                @change="versionChange"
                            >
                                <el-option
                                    v-for="item in versions"
                                    :key="item.id"
                                    :label="`v${item.version_number} ${statusMap[item.status_code]}`"
                                    :value="item.id"
                                >
                                    <span style="float: left">{{ `v${item.version_number}` }}</span>
                                    <span style="float: right; color: #8492a6; font-size: 13px">{{
                                        statusMap[item.status_code]
                                    }}</span>
                                </el-option>
                            </el-select>
                        </div>
                    </div>
                    <!-- 问卷主体 -->
                    <div class="statisticsWrap cf">
                        <LeftSidebar :store="store" @scroll="scrolls" />
                        <Main :store="store" />
                        <RightSidebar :selected="store.selected" />
                    </div>
                </div>
                <el-dialog
                    title="预览"
                    :visible.sync="dialogVisible"
                    width="800px"
                    height="100%"
                    custom-class="preview-modal"
                    :before-close="handleClose"
                >
                    <div>
                        预览地址：<el-link type="primary" :href="mobileUrl">{{ mobileUrl }}</el-link>
                    </div>
                    <el-tabs v-model="activeName" stretch>
                        <el-tab-pane label="pc端" name="pc">
                            <div style="border: solid 10px #f5f7f9; height: 580px">
                                <div class="statistics cf">
                                    <h2 class="center" style="text-align: center">{{ store.title }}</h2>
                                    <el-divider></el-divider>
                                </div>
                                <Main :store="store" :setHeight="false" style="height: 500px" />
                                <div
                                    v-if="previewShow"
                                    style="display: flex; justify-content: center; padding-bottom: 16px"
                                    @click="submitBtn"
                                >
                                    <gupo-button type="primary" v-loading.fullscreen.lock="fullscreenLoading" disabled
                                        >提交</gupo-button
                                    >
                                </div>
                            </div>
                        </el-tab-pane>
                        <el-tab-pane label="移动端" name="mobile">
                            <div class="preview_iframe">
                                <div class="phone">
                                    <div class="phone_iframe">
                                        <iframe
                                            name="PhoneSurvey"
                                            frameborder="0"
                                            :src="mobileUrl"
                                            id="PhoneSurvey"
                                            scrolling="auto"
                                            :key="iframeKey"
                                        />
                                    </div>
                                </div>
                            </div>
                        </el-tab-pane>
                    </el-tabs>
                </el-dialog>
                <el-dialog title="评估报告" width="1200px" height="100%" :visible.sync="settingDialogVisible">
                    <Report
                        :code="userCode"
                        :store="store"
                        :minScore="minScore"
                        :maxScore="maxScore"
                        :minScoreLength="minScoreLength"
                        :maxScoreLength="maxScoreLength"
                        ref="report"
                        @close="() => (settingDialogVisible = false)"
                    />
                </el-dialog>
                <el-dialog title="问卷设置" width="1200px" height="100%" :visible.sync="settingVisible">
                    <Setting ref="setting" @close="() => (settingVisible = false)" @update="onUpdateQuestion" />
                </el-dialog>
                <el-dialog title="成分设置" width="1200px" height="100%" :visible.sync="settingsIngredientVisible">
                    <Ingredient :code="userCode" ref="evaluations" @close="() => (settingsIngredientVisible = false)" />
                </el-dialog>
                <el-dialog title="编辑操作" width="500px" height="100%" :visible.sync="editVisible">
                    <span>当前已发布版本，编辑后将创建新的草稿版本，请确认操作。</span>
                    <span slot="footer" class="dialog-footer">
                        <el-button @click="editVisible = false">取 消</el-button>
                        <el-button type="primary" @click="editClose"> 确 定 </el-button>
                    </span>
                </el-dialog>
                <el-dialog title="版本发布" width="500px" height="100%" :visible.sync="releaseVisible">
                    <span>是否以当前草稿发布版本?</span>
                    <span slot="footer" class="dialog-footer">
                        <el-button @click="releaseVisible = false">取 消</el-button>
                        <el-button type="primary" @click="onRelease"> 确 定 </el-button>
                    </span>
                </el-dialog>
            </div>
            <el-empty class="questionEmpty" description="暂无数据" v-else></el-empty>
        </div>
    </div>
</template>
<script>
import QuestionStore, { testData } from './store'
import LeftSidebar from './layout/QuestionLeft.vue'
import RightSidebar from './layout/QuestionRight.vue'
import Main from './layout/QuestionMain.vue'
import Report from './Report.vue'
import Setting from './Setting.vue'
import Ingredient from './Ingredient.vue'
import * as service from './service'
import _ from 'lodash'
import { mapGetters } from 'vuex'

export default {
    props: ['id'],
    name: 'Question',
    components: {
        LeftSidebar,
        RightSidebar,
        Main,
        Report,
        Setting,
        Ingredient,
    },
    data() {
        return {
            releaseVisible: false,
            editVisible: false,
            currentVersion: '',
            statusMap: {
                draft: '草稿',
                published: '已发布',
            },
            versions: [],
            minScoreLength: [],
            maxScoreLength: [],
            store: null,
            isLoading: true,
            dialogVisible: false,
            settingDialogVisible: false,
            settingsIngredientVisible: false,
            fullscreenLoading: false,
            activeName: 'pc',
            iframeKey: 1,
            code: '',
            previewShow: true,
            previewUrl: '',
            settingVisible: false,
        }
    },
    computed: {
        minScore() {
            let min_score = 0
            this.store?.questions?.forEach((question) => {
                if (question.optionsType === 'select' && question.is_required === 1) {
                    min_score =
                        min_score +
                        _.minBy(
                            question.options.filter((item) => item.score > -1),
                            'score'
                        )?.score
                }
            })
            return min_score
        },
        maxScore() {
            let max_score = 0
            this.store?.questions?.forEach((question) => {
                if (question.optionsType === 'select') {
                    if (question.type === 'radio' || question.is_accumulate === 1) {
                        max_score =
                            max_score +
                            _.maxBy(
                                question.options.filter((item) => item.score > -1),
                                'score'
                            )?.score
                    } else if (question.type === 'checkbox') {
                        max_score =
                            max_score +
                            question.options.filter((item) => item.score > -1).reduce((sum, current) => sum + current.score, 0)
                    }
                }
            })
            return max_score
        },
        userCode() {
            return this.$route.query?.code || this.$store.getters.code
            // return 'eb76823e-d71e-4773-9f0a-05342ab1ff68'
        },
        mobileUrl() {
            // if (process.env.NODE_ENV === 'production') {
            //     return `http://gw-in.group-ds.com:50020/bmo-questionnaire-mobile/#/submit?code=${this.userCode}&viewer=sWL6E49PaNLeAq`
            // } else {
            //     return `https://demo.group-ds.com/bmo-questionnaire-mobile/#/submit?code=${this.userCode}&viewer=sWL6E49PaNLeAq`
            // }
            // return (
            //     window.location.origin + `/bmo-questionnaire-mobile/#/submit?code=${this.code}&viewer=sWL6E49PaNLeAq`
            // )
            return this.previewUrl
        },
    },
    watch: {
        store: {
            handler(value) {
                console.log(value, '我是value')
            },
            deep: true,
        },
    },
    created() {
        // debugger
        this.getQuestion()
        service
            .mobileUrl({ code: this.userCode || 0, is_relative: 0 })
            .then((res) => {
                this.previewUrl = res.data?.[0]
            })
            .catch((err) => {
                this.$message.error(err.message)
                console.error('err', err)
            })
    },
    methods: {
        getQuestion(version_id) {
            this.fullscreenLoading = true
            if (this.userCode) {
                service
                    .show({
                        code: this.userCode,
                        version_id,
                    })
                    .then((res) => {
                        if (res.code == '200') {
                            res.data.logics = res.data.logics || null
                            this.store = new QuestionStore(res.data)
                        } else {
                            this.store = null
                            this.$message(res.message)
                        }
                        this.getVersion()
                        this.currentVersion = res.data?.version_id
                        console.log(this.currentVersion, '我是111')
                        this.isLoading = false
                        this.fullscreenLoading = false
                    })
                    .catch((err) => {
                        console.error('err', err)
                        this.isLoading = false
                        this.fullscreenLoading = false
                    })
            } else {
                const _store = new QuestionStore(JSON.parse(localStorage.getItem('store')), true, this)
                delete _store.vm
                this.store = _store

                if (this.store) {
                    this.store.preview = false
                }
                this.isLoading = false
                this.fullscreenLoading = false
            }
        },
        async getVersion() {
            const { data } = await service.getVersions({
                code: this.$route.query.code,
            })
            console.log(data, '我是333')

            this.versions = data
            console.log(this.versions, '我是222')
        },

        async editClose() {
            await this.save()
            this.editVisible = false
        },
        versionChange(value) {
            console.log(value, '我是value')

            this.getQuestion(value)
        },
        handleSettings() {
            this.settingDialogVisible = true
        },
        handleIngredientSettings() {
            this.settingsIngredientVisible = true
        },
        handleQuestionSetting() {
            this.settingVisible = true
        },
        submitBtn() {
            this.fullscreenLoading = true
        },
        preview() {
            this.dialogVisible = true
            this.store.preview = true
            this.previewShow = false
        },
        check() {
            if (_.compact(this.minScoreLength).length || _.compact(this.maxScoreLength).length) {
                this.$message.error('评分报告填写分值有误,请检查！')
                return false
            } else {
                return true
            }
        },
        localSave() {
            if (this.store.questions.length == 0) {
                this.$message('无法保存，题目为空')
            } else {
                this.fullscreenLoading = true
                localStorage.setItem('store', JSON.stringify(this.store.toJson()))
                this.fullscreenLoading = false
                this.$message('本地保存成功（测试使用）')
                // service.save(this.store.toJson()).then((res) => {
                //     this.fullscreenLoading = false
                //     if (res.code == '200') {
                //         this.$message('保存成功')
                //         this.iframeKey++
                //         window.parent.postMessage(JSON.stringify(res), '*')
                //         if (window.__MICRO_APP_ENVIRONMENT__) {
                //             window.microApp.dispatch(res)
                //         }
                //     }
                // })
            }
        },
        async save(isBack) {
            console.log(this.store.toJson())
            // debugger
            if (!this.userCode) {
                this.$message('无法保存，未生成问卷码')
            } else if (this.store.questions.length == 0) {
                this.$message('无法保存，题目为空')
            } else if (
                _.find(this.store.questions, (o) => {
                    return o.type == 'tab'
                }) &&
                this.store.questions[0].type != 'tab'
            ) {
                this.$message('题目分页时第一题必须为分页栏！')
            } else {
                if (!this.check()) {
                    return
                }
                this.fullscreenLoading = true
                window.parent.postMessage({ type: 'beforeSubmit' }, '*')
                if (window.__MICRO_APP_ENVIRONMENT__) {
                    window.microApp.dispatch({
                        type: 'beforeSubmit',
                    })
                }
                service.save(this.store.toJson()).then((res) => {
                    if (res.code == '200') {
                        this.$message.success('保存成功')
                        this.iframeKey++
                        // this.store = new QuestionStore(res.data)
                        this.getQuestion()
                        // this.getVersion()
                        if (isBack) {
                            window.parent.postMessage({ type: 'submit', data: JSON.parse(JSON.stringify(res)) }, '*')
                            if (window.__MICRO_APP_ENVIRONMENT__) {
                                window.microApp.dispatch({
                                    type: 'submit',
                                    data: res.data,
                                })
                            }
                        }
                        // window.location.reload()
                    } else if (res.code === 412) {
                        this.$message.error(res.message)
                    }
                })
            }
            // window.microApp.dispatch({ type: '子应用发送的数据' })
        },
        onRelease() {
            if (!this.userCode) {
                this.$message('无法发布，未生成问卷码')
            } else if (this.store.questions.length == 0) {
                this.$message('无法发布，题目为空')
            } else if (
                _.find(this.store.questions, (o) => {
                    return o.type == 'tab'
                }) &&
                this.store.questions[0].type != 'tab'
            ) {
                this.$message('题目分页时第一题必须为分页栏！')
            } else {
                if (!this.check()) {
                    return
                }
                this.fullscreenLoading = true
                window.parent.postMessage({ type: 'beforeRelease' }, '*')
                if (window.__MICRO_APP_ENVIRONMENT__) {
                    window.microApp.dispatch({
                        type: 'beforeRelease',
                    })
                }
                service.releaseVersion(this.store.toJson()).then((res) => {
                    this.releaseVisible = false
                    this.fullscreenLoading = false
                    if (res.code == '200') {
                        this.$message.success('发布成功')
                        this.iframeKey++
                        // this.store = new QuestionStore(res.data)
                        this.getQuestion()
                        // this.getVersion()
                        window.parent.postMessage({ type: 'release' }, '*')
                        if (window.__MICRO_APP_ENVIRONMENT__) {
                            window.microApp.dispatch({
                                type: 'release',
                                data: res.data,
                            })
                        }
                        // this.store = new QuestionStore(data)
                        // this.getVersion()
                    } else if (res.code === 412) {
                        this.$message.error(res.message)
                    }
                })
            }
        },
        handleClose(done) {
            this.store.preview = false
            this.previewShow = true
            done()
            // this.$confirm('确认关闭？')
            //     .then((_) => {
            //         this.store.preview = false
            //         done()
            //     })
            //     .catch((_) => {})
        },
        scrolls(index) {
            var qt = document.body.getElementsByClassName('el-form-item questionItem')
            qt[index].scrollIntoView({ behavior: 'smooth', block: 'start' })
        },
        onUpdateQuestion() {
            this.getQuestion()
            this.settingVisible = false
        },
    },
}
</script>
<style lang="less" scoped>
.cf {
    zoom: 1;
}

// .cf::after {
//     display: block;
//     height: 0;
//     clear: both;
//     font-size: 0;
//     content: '.';
//     visibility: hidden;
// }
.noData {
    padding: 50px 0;
    text-align: center;
    color: #999;
}
.question {
    position: relative;
    height: 100%;
    .questionHeader {
        padding: 10px 0;
        border-top: 10px solid #f5f7f9;

        .el-steps {
            width: 700px;
            margin: 0 auto;

            /deep/ .el-step {
                .el-step__icon {
                    width: 24px;
                    height: 24px;

                    .el-icon-check {
                        font-size: 25px;
                    }

                    &.is-text {
                        color: #fff;
                        background: #2491fc;
                        border-color: #2491fc;
                    }
                }

                .el-step__title span {
                    font-size: 13px;
                }
            }
        }
    }

    .statistics {
        padding: 10px 15px;
        background: white;
        // border-top: 10px solid #f5f7f9;
        border-bottom: 10px solid #f5f7f9;
        display: flex;
        justify-content: space-between;
        align-items: center;
        .left {
            // float: left;
            font-size: 18px;
            line-height: 40px;
            color: #323232;
        }

        .right {
            // float: right;
            font-size: 16px;
        }
    }

    .statisticsWrap {
        position: relative;
        background: #f5f7f9;
        display: flex;
        align-items: stretch;
        height: calc(100% - 70px);
        // height: 896px; // 主页面高度固定，否则滑动时两侧操作栏无法固定
        overflow: hidden;
        .questionLefts {
            display: inline-block;
            width: 15%;
            flex: 1;
            vertical-align: top;
            background: white;
            border-right: 10px solid #f5f7f9;
        }

        .questionMins {
            display: inline-block;
            width: 60%;
            flex: auto;
            overflow: auto;
            vertical-align: top;
            background: #f5f7f9;
        }

        .questionRights {
            display: inline-block;
            width: 25%;
            flex: 1.2;
            vertical-align: top;
            background: white;
            border-left: 10px solid #f5f7f9;
        }
    }
}

::v-deep .preview-modal {
    // width: calc(100% - 30%) !important;
    height: calc(100% - 32px);
    margin: 16px auto !important;
    // overflow-y: auto;
    .el-dialog__body {
        height: calc(100% - 124px);
        padding: 8px 20px;
    }
    .preview_iframe {
        text-align: center;
        .phone {
            position: relative;
            margin-top: 10px;
            display: inline-block;
            width: 372px;
            height: 580px;
            background: url('../../assets/images/phonewrapper.png');
            background-size: 372px 580px;
            iframe {
                width: 318px;
                height: 470px;
                margin: 74px 0 0;
                ::v-deep .questionnaireSubmit-footer button {
                    display: none !important;
                }
            }
        }
    }
}
</style>
