<template>
    <div style="height: 100%">
        <el-dialog
            class="dialog"
            title="预览"
            :visible.sync="dialogVisible"
            width="800px"
            height="100%"
            custom-class="preview-modal"
            :before-close="handleClose"
        >
            <div>
                预览地址：<el-link type="primary" :href="iframeUrl">{{ iframeUrl }}</el-link>
            </div>
            <el-tabs v-model="activeName" stretch>
                <el-tab-pane label="pc端" name="pc">
                    <div style="border: solid 10px #f5f7f9">
                        <div class="statistics1 cf">
                            <h2 class="center" style="text-align: center">{{ title }}</h2>
                            <el-divider></el-divider>
                        </div>
                        <Main :store="store" :setHeight="false" style="height: 565px;" />
                        <!-- <div style="display: flex; justify-content: center; padding-bottom: 16px" @click="submitBtn">
                            <gupo-button type="primary" v-loading.fullscreen.lock="fullscreenLoading" disabled>提交</gupo-button>
                        </div> -->
                    </div>
                </el-tab-pane>
                <el-tab-pane label="移动端" name="mobile">
                    <div class="preview_iframe">
                        <div class="phone">
                            <div class="phone_iframe">
                                <iframe name="PhoneSurvey" frameborder="0" :src="iframeUrl" id="PhoneSurvey" scrolling="auto" />
                            </div>
                        </div>
                    </div>
                </el-tab-pane>
            </el-tabs>
        </el-dialog>
        <!-- <el-empty description="暂无数据" v-else></el-empty> -->
    </div>
</template>
<script>
import QuestionStore, { testData } from './store'
import Main from './layout/QuestionMain.vue'
import * as service from './service'
export default {
    props: ['id'],
    name: 'Question',
    components: {
        Main,
    },
    data() {
        return {
            store: null,
            title: '',
            dialogVisible: true,
            fullscreenLoading: false,
            activeName: 'pc',
            iframeUrl: '',
        }
    },
    watch: {
        $route() {
            location.reload()
        },
    },
    mounted() {
        if (this.$route.query.code && this.$route.query.code != 0) {
            service
                .show({
                    code: this.$route.query.code,
                })
                .then((res) => {
                    if (res.code == '200') {
                        this.title = res.data.title
                        this.store = new QuestionStore(res.data)
                        this.store.preview=true
                    } else {
                        this.store = null
                        this.$message(res.message)
                    }
                })
        } else {
            this.store = new QuestionStore(JSON.parse(localStorage.getItem('store')), true, this)
            this.store.preview = false
        }
        this.mobileUrl()
        window.addEventListener('message', this.handleMessage, true)
    },
    methods: {
        mobileUrl() {
            // if (process.env.NODE_ENV === 'development') {
            //     this.iframeUrl = `http://10.123.234.102:11224/#/submit?code=${this.$route.query.code}&viewer=sWL6E49PaNLeAq`
            // } else {
            //     this.iframeUrl = `https://demo.group-ds.com/bmo-questionnaire-mobile/#/submit?code=${this.$route.query.code}&viewer=sWL6E49PaNLeAq`
            // }
            this.iframeUrl = window.location.origin + `/bmo-questionnaire-mobile/#/submit?code=${this.$route.query.code}&viewer=sWL6E49PaNLeAq`
        },
        handleClose(done) {
            this.dialogVisible = false
            this.store.preview = false
            this.$router.push({ name: 'question.index'})
        },
        handleMessage(event) {
            if (event.data.type == 'submit') {
                this.$router.go(-1)
            }
        },
        submitBtn() {
            this.fullscreenLoading = true
        },
    },
}
</script>
<style lang="less" scoped>
.cf {
    zoom: 1;
}

.cf::after {
    display: block;
    height: 0;
    clear: both;
    font-size: 0;
    content: '.';
    visibility: hidden;
}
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

    .statistics1 {
        padding: 10px 15px;
        background: white;
        // border-top: 10px solid #f5f7f9;
        border-bottom: 10px solid #f5f7f9;

        .left {
            float: left;
            font-size: 18px;
            line-height: 40px;
            color: #323232;
        }

        .right {
            float: right;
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
    overflow-y: auto;
    .el-dialog__body {
        height: calc(100% - 54px);
        padding: 8px 20px;
        overflow: auto;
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
