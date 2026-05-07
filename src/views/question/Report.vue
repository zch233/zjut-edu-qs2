<template>
    <div id="report">
        <!-- <div class="report">评估报告</div>
        <div class="cutLine" /> -->
        <div>页面最小值: <span style="font-weight: 700;">{{ this.minScore }}</span></div>
        <div>页面最大值: <span style="font-weight: 700;">{{ this.maxScore }}</span></div>
        <div class="cutLine" />
        <div class="title">
            <span>分值段</span>
            <span>评价结果</span>
            <span>详情描述</span>
        </div>
        <div>
            <div v-for="(item, index) in store.evaluations || []" :key="index" class="content">
                <div style="display: flex; justify-content: space-between; align-items: center; position: relative">
                    <div>
                        <el-input v-model.number="item.min_score" type="number" size="large" @input="handleCheck(index, item)" />
                        <span
                            style="font-size: 13px; position: absolute; bottom: -24px; left: 0; color: red"
                            v-if="minScoreLength[index]"
                            >{{ minScoreLength[index] }}</span
                        >
                    </div>
                    <span style="font-size: 13px"> 至 </span>
                    <div>
                        <el-input v-model.number="item.max_score" type="number" @input="handleCheck(index, item)" />
                        <span
                            style="font-size: 13px; position: absolute; bottom: -24px; right: 0; color: red"
                            v-if="maxScoreLength[index]"
                            >{{ maxScoreLength[index] }}</span
                        >
                    </div>
                </div>
                <el-input v-model="item.result" type="text" />
                <el-input v-model="item.descpt" type="textarea" />
                <span class="addOne" @click="add">加一行</span>
                <span class="delete" @click="remove(index)">删除</span>
            </div>
        </div>
        <div class="submit">
            <el-button type="primary" size="small" @click="reportSubmit">提交</el-button>
        </div>
    </div>
</template>

<script>
import { evaluate } from './service'
import _ from 'lodash'
export default {
    props: ['code', 'store', 'minScore', 'maxScore', 'minScoreLength', 'maxScoreLength'],
    // watch: {
    //     // 评估报告信息获取
    //     info: function (newVal) {
    //         if (newVal.result_info.length > 0) {
    //             this.report = newVal.result_info
    //         }
    //     },
    // },
    mounted() {
        if(this.store.evaluations?.length == 0) {
            this.store.evaluations.push({ min_score: '', max_score: '', result: '', descpt: '' })
        }
    },
    methods: {
        handleCheck(index, item) {
            this.handleMaxScore(index, item)
            this.handleMinScore(index, item)
        },
        handleMaxScore(index, item) {
            if (item.max_score < this.minScore) {
                this.maxScoreLength[index] = '值不能小于页面最小值'
            } else if (item.max_score > this.maxScore) {
                this.maxScoreLength[index] = '值不能大于页面最大值'
            } else if (item.max_score < item.min_score) {
                this.maxScoreLength[index] = '值必须大于左侧最小值'
            } else {
                this.maxScoreLength[index] = false
            }
        },
        handleMinScore(index, item) {
            if (item.min_score < this.minScore) {
                this.minScoreLength[index] = '值不能小于页面最小值'
            } else if (item.min_score > this.maxScore) {
                this.minScoreLength[index] = '值不能大于页面最大值'
            } else if (item.min_score > item.max_score) {
                this.minScoreLength[index] = '值必须小于右侧最小值'
            } else {
                this.minScoreLength[index] = false
            }
        },
        // 评估报告新增一行
        add() {
            this.store.evaluations.push({ min_score: '', max_score: '', result: '', descpt: '' })
        },
        // 评估报告删除
        remove(index) {
            if (this.store.evaluations?.length === 1) {
                this.$message('至少保留一条结果')
                return
            } else {
                this.store.evaluations.splice(index, 1)
                this.minScoreLength.splice(index, 1)
                this.maxScoreLength.splice(index, 1)
            }
        },
        check() {
            this.store.evaluations.forEach((item, index) => {
                this.handleCheck(index, item)
                // if (item.max_score > this.maxScore) {
                //     this.maxScoreLength[index] = true
                //     return true
                // } else {
                //     this.maxScoreLength[index] = false
                // }
                // if (item.min_score < this.minScore) {
                //     this.minScoreLength[index] = true
                //     return true
                // } else {
                //     this.minScoreLength[index] = false
                // }
            })
            if (_.compact(this.minScoreLength)?.length || _.compact(this.maxScoreLength)?.length) {
                this.$message.error('评分报告填写分值有误,请检查！')
                return false
            } else {
                return true
            }
        },
        // 提交评估报告
        reportSubmit() {
            if (this.check()) {
                evaluate({
                    code: this.code,
                    // min_score: this.question.score_range.min,
                    // max_score: this.question.score_range.max,
                    evaluations: this.store.evaluations,
                    // result: this.report,
                    // descpt: this.descpt,
                }).then((res) => {
                    console.log(res)
                    if (res.code == '200') {
                        this.$message.success('提交成功')
                        this.$emit('close')
                        // this.$router.push('/questionnaire/followup')
                    }
                })
            }
        },
    },
}
</script>

<style>
#report {
    width: 1065px;
    margin: 16px auto;
    font-size: 16px;
    font-weight: 400;
    font-family: Alibaba PuHuiTi;
    line-height: 22px;
    color: #333333;
}
.cutLine {
    width: 1065px;
    height: 1px;
    background: rgba(0, 0, 0, 0.06);
    margin-top: 8px;
    margin-bottom: 18px;
}
.title {
    font-size: 15px;
}
.title span:first-child {
    margin-left: 14px;
}
.title span:nth-child(2) {
    margin-left: 248px;
}
.title span:last-child {
    margin-left: 120px;
}
.content {
    margin: 12px 0 18px 14px;
    display: flex;
    align-items: center;
}
.content > div {
    display: inline-block;
}
.content > div:first-child {
    width: 266px;
}
.content > div:nth-child(2) {
    width: 120px;
    margin-left: 26px;
}
.content > div:nth-child(3) {
    width: 300px;
    margin-left: 60px;
}
.content > div > div {
    width: 100px;
}
.content .el-input__inner {
    height: 32px;
    line-height: 22px;
}
.content .el-textarea__inner {
    min-height: 64px !important;
    resize: none;
}
.content input,
.content .el-textarea__inner {
    background: rgba(255, 255, 255, 0.39);
    border: 1px solid #dcdfe6;
    border-radius: 3px;
    outline: none;
    font-size: 12px;
    color: #666666;
}
.content input:focus,
.content .el-textarea__inner:focus {
    background: rgba(240, 242, 245, 0.39);
}
/* .content > div input {
  width: 77px;
  height: 22px;
}
.content > input#second {
  margin-left: 48px;
  width: 128px;
  height: 22px;
}
.content > input#third {
  margin-left: 48px;
  width: 542px;
  min-height: 22px;
} */
.content > span {
    font-size: 12px;
    cursor: pointer;
}
.content > span.addOne {
    color: #008dff;
    margin-left: 24px;
}
.content > span.delete {
    color: #ff4d4f;
    margin-left: 16px;
}
.submit {
    width: 100%;
    text-align: center;
}
</style>
