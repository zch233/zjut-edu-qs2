<template>
    <div ref="evaluations" id="evaluations" v-loading="loading">
        <el-form ref="form" :model="form" label-width="100px">
            <div>
                <el-form-item label="标签" prop="type" required>
                    <el-select v-model="form.type" filterable placeholder="请选择类型">
                        <el-option
                            v-for="item in category"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                        ></el-option>
                    </el-select>
                </el-form-item>
            </div>
            <div v-if="form.elements.length">
                <div v-for="(item, index) in form.elements" :key="item.key">
                    <div class="cutLine"/>
                    <el-form-item :label="`评估维度${index+1} `">
                        <el-input
                            style="width: 217px"
                            v-model="item.title"
                            placeholder="请输入评估维度"
                        ></el-input>
                        <div class="options">
                            <span class="addOne" @click="addElement">加维度</span>
                            <span class="delete" @click="removeElement(index)">删除</span>
                        </div>
                    </el-form-item>
                    <div class="title">
                        <span>分值段</span>
                        <span>评价结果</span>
                        <span>详情描述</span>
                    </div>
                    <div>
                        <div ref="content" class="content" v-for="(_item, _index) in item.evaluations" :key="_item.key">
                            <div style="display: flex; justify-content: space-between; align-items: center; position: relative">
                                <div>
                                    <el-input v-model.number="_item.min" type="number" size="large"/>
                                </div>
                                <span style="font-size: 13px"> 至 </span>
                                <div>
                                    <el-input v-model.number="_item.max" type="number"/>
                                </div>
                            </div>
                            <el-input v-model="_item.result" type="text"/>
                            <el-input v-model="_item.descpt" type="textarea"/>
                            <div class="options">
                                <span class="addOne" @click="addEvaluation(index)">加一行</span>
                                <span class="delete" v-if="_index > 0" @click="removeEvaluation(index, _index)">删除</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div v-else>
                <div class="cutLine"/>
                <div class="options">
                    <span class="addOne" @click="addElement">加维度</span>
                </div>
            </div>
            <div>
                <div class="cutLine"/>
                <el-form-item :label="`规则库`" prop="script" required>
                    <el-input
                        v-model="form.script"
                        type="textarea"
                        placeholder="请输入规则"
                        :rows="4"
                    ></el-input>
                </el-form-item>
            </div>
            <div class="submit">
                <el-button :loading="loadingSubmit" type="primary" size="small" @click="reportSubmit">提交</el-button>
            </div>
        </el-form>
    </div>
</template>

<script>
import { evaluateElement, evaluateElementGet } from './service';

const BASE_EVALUATION = () => ({ key: Date.now(), min: '', max: '', result: '', descpt: '' });
const BASE_ELEMENT = () => ({
    key: Date.now(),
    title: '',
    evaluations: [BASE_EVALUATION()],
});
const CATEGORY = [{ label: '待办问卷', value: 0 }, { label: '量表', value: 1 }];
export default {
    props: ['code'],
    data () {
        return {
            loading: false,
            loadingSubmit: false,
            form: {
                type: '',
                script: '',
                elements: [],
            },
            category: CATEGORY,
        };
    },
    mounted () {
        this.reportGet();
    },
    methods: {
        addElement () {
            this.form.elements = [
                ...this.form.elements,
                BASE_ELEMENT(),
            ];
            this.$nextTick(() => {
                this.$refs.evaluations.scrollTop = this.$refs.evaluations.scrollHeight;
            });
        },
        removeElement (index) {
            this.form.elements = this.form.elements.slice(0, index).concat(this.form.elements.slice(index + 1));
        },
        // 评估报告新增一行
        addEvaluation (index) {
            this.form.elements = this.form.elements.slice(0, index).concat({
                ...this.form.elements[index], evaluations: [
                    ...this.form.elements[index].evaluations,
                    BASE_ELEMENT(),
                ],
            }).concat(this.form.elements.slice(index + 1));
            this.$nextTick(() => {
                this.$refs.evaluations.scrollTop = this.$refs.evaluations.scrollHeight;
            });
        },
        // 评估报告删除
        removeEvaluation (index, _index) {
            this.form.elements = this.form.elements.slice(0, index).concat({
                ...this.form.elements[index], evaluations:
                    this.form.elements[index].evaluations.slice(0, _index).concat(this.form.elements[index].evaluations.slice(_index + 1)),
            }).concat(this.form.elements.slice(index + 1));
        },

        // 获取评估报告
        reportGet () {
            this.loading = true;
            evaluateElementGet({ code: this.code }).then((res) => {
                this.form = {
                    ...res.data,
                    elements: res.data.elements?.map(v => {
                        v.evaluations = v.evaluations?.map(_v => ({ key: Date.now(), ..._v })) || [BASE_EVALUATION()];
                        return { key: Date.now(), ...v };
                    }) || [
                        BASE_ELEMENT(),
                    ],
                };
            }).catch(() => {
                this.$message.error('获取失败');
            }).finally(() => {
                this.loading = false;
            });
        },
        // 提交评估报告
        async reportSubmit () {
            await this.$refs.form.validate()
            this.loadingSubmit = true;
            evaluateElement(this.form).then(() => {
                this.$message.success('提交成功');
                this.$emit('close');
            }).catch(() => {
                this.$message.error('提交失败');
            }).finally(() => {
                this.loadingSubmit = false;
            });
        },
    },
};
</script>

<style lang="less" scoped>
#evaluations {
    max-height: 70vh;
    overflow-y: auto;
    width: 1065px;
    margin: 0 auto;
    font-size: 16px;
    font-weight: 400;
    font-family: Alibaba PuHuiTi;
    line-height: 22px;
    color: #333333;

    .cutLine {
        width: 100%;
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

    .options {
        display: inline-block;
    }

    .options > span {
        font-size: 12px;
        cursor: pointer;
    }

    .options > span.addOne {
        color: #008dff;
        margin-left: 24px;
    }

    .options > span.delete {
        color: #ff4d4f;
        margin-left: 16px;
    }

    .submit {
        width: 100%;
        text-align: center;
    }
}

</style>
