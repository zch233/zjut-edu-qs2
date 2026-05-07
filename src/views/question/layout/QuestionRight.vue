<template>
    <div class="questionRights" v-if="selected">
        <div class="item title">题目设置</div>
        <div v-if="selected.type != 'tab'">
            <!--            <div class="item questionItem" v-if="selected.optionsType">-->
            <!--                <div class="setUp">题型设置</div>-->
            <!--                <gupo-select v-model="selected.type" placeholder="请选择" size="small">-->
            <!--                    <gupo-option v-for="item in selected.types" :key="item.value" :label="item.label" :value="item.value">-->
            <!--                    </gupo-option>-->
            <!--                </gupo-select>-->
            <!--            </div>-->
            <div class="item questionAnswer" v-if="selected.optionsType === 'select'">
                <div class="setUp">是否多选</div>
                <gupo-switch v-model="selected.type" :active-value="'checkbox'" :inactive-value="'radio'"> </gupo-switch>
            </div>
            <div class="item questionAnswer">
                <div class="setUp">此题必答</div>
                <gupo-switch v-model="selected.is_required" :active-value="1" :inactive-value="0"> </gupo-switch>
            </div>
            <div class="item questionAnswer">
                <template>
                    <div class="setUp">答案分值</div>
                    <gupo-switch v-model="selected.is_open_score" :active-value="1" :inactive-value="0"> </gupo-switch>
                </template>
                <ul class="answerScoreUl" v-if="selected.is_open_score === 1">
                    <li v-for="(item, index) in selected.options" :key="index">
                        <Tooltip effect="dark" :content="`${index + 1} ${item.text}`" placement="top-start">
                            <p style="width: 120px">{{ index + 1 }}.{{ item.text || '无标题' }}</p>
                        </Tooltip>
                        <div style="width: 100%">
                            <gupo-input v-model.number="item.score" placeholder="请输入" size="small"></gupo-input>
                            <span>分</span>
                        </div>
                    </li>
                </ul>
            </div>
            <div class="item questionAnswer" v-if="selected.is_open_score && selected.type === 'checkbox'">
                <div class="setUp">答案分值不累加</div>
                <gupo-switch v-model="selected.is_accumulate" :active-value="1" :inactive-value="0"> </gupo-switch>
            </div>
            <!-- <div class="item questionAnswer" v-if="selected.type==='textarea'">
                <div class="setUp">是否预填</div>
                <gupo-switch v-model="selected.is_prefill" :active-value="1" :inactive-value="0"> </gupo-switch>
            </div> -->
            <div class="item questionAnswer">
                <div class="setUp">题干说明</div>
                <gupo-switch v-model="selected.is_open_descpt" :active-value="1" :inactive-value="0"> </gupo-switch>
            </div>
            <div v-if="selected.type === 'textarea'">
                <div class="item questionItem">
                    <div class="setUp">格式：</div>
                </div>
                <div class="item questionItem">
                    <div class="setUp">验证规则</div>
                    <div style="width: 100%; margin-top: 10px">
                        <gupo-select
                            v-model="validateValue.value"
                            @change="handleValidateChange($event, 'textarea')"
                            clearable
                            placeholder="请选择"
                            size="small"
                        >
                            <gupo-option
                                v-for="item in Object.values(validate.textarea.label)"
                                :key="item.value"
                                :label="item.name"
                                :value="item.value"
                            >
                            </gupo-option>
                        </gupo-select>
                    </div>
                </div>
                <div v-if="validateValue.config && validateValue.value">
                    <div v-if="validateValue.value === validate.textarea.NUMBER">
                        <div class="item questionItem">
                            <div class="setUp">最小数值</div>
                            <div style="width: 100%; margin-top: 10px">
                                <gupo-input-number
                                    v-model="validateValue.config.min"
                                    @change="handleValidateChange($event, 'textarea')"
                                    placeholder="请输入"
                                    size="small"
                                ></gupo-input-number>
                            </div>
                        </div>
                        <div class="item questionItem">
                            <div class="setUp">最大数值</div>
                            <div style="width: 100%; margin-top: 10px">
                                <gupo-input-number
                                    v-model="validateValue.config.max"
                                    @change="handleValidateChange($event, 'textarea')"
                                    placeholder="请输入"
                                    size="small"
                                ></gupo-input-number>
                            </div>
                        </div>
                    </div>
                    <div v-else-if="validateValue.value === validate.textarea.CHINESE">
                        <div class="item questionItem">
                            <div class="setUp">最多填写</div>
                            <div style="width: 100%; margin-top: 10px">
                                <gupo-input-number
                                    v-model="validateValue.config.maxlength"
                                    @change="handleValidateChange($event, 'textarea')"
                                    placeholder="请输入"
                                    size="small"
                                    :min="1"
                                ></gupo-input-number>
                            </div>
                        </div>
                    </div>
                    <div class="item questionItem">
                        <div class="setUp">提示文案</div>
                        <div style="width: 100%; margin-top: 10px">
                            <gupo-input
                                v-model="validateValue.config.placeholder"
                                @change="handleValidateChange($event, 'textarea')"
                                placeholder="请输入"
                                size="small"
                            ></gupo-input>
                        </div>
                    </div>
                </div>
            </div>
            <div v-if="['radio', 'checkbox'].includes(selected.type)">
                <div class="item questionItem">
                    <div class="setUp">格式：</div>
                </div>
                <div class="item questionItem">
                    <div class="setUp">验证规则</div>
                    <div style="width: 100%; margin-top: 10px">
                        <gupo-select
                            v-model="validateValue.value"
                            @change="handleValidateChange($event, 'select')"
                            clearable
                            placeholder="请选择"
                            size="small"
                        >
                            <gupo-option
                                v-for="item in Object.values(validate.select.label)"
                                :key="item.value"
                                :label="item.name"
                                :value="item.value"
                            >
                            </gupo-option>
                        </gupo-select>
                    </div>
                </div>
                <div v-if="validateValue.config && validateValue.value">
                    <div v-if="validateValue.value === validate.select.LENGTH">
                        <div class="item questionItem">
                            <div class="setUp">最小数值</div>
                            <div style="width: 100%; margin-top: 10px">
                                <gupo-input-number
                                    v-model="validateValue.config.min"
                                    @change="handleValidateChange($event, 'select')"
                                    placeholder="请输入"
                                    size="small"
                                ></gupo-input-number>
                            </div>
                        </div>
                        <div class="item questionItem">
                            <div class="setUp">最大数值</div>
                            <div style="width: 100%; margin-top: 10px">
                                <gupo-input-number
                                    v-model="validateValue.config.max"
                                    @change="handleValidateChange($event, 'select')"
                                    placeholder="请输入"
                                    size="small"
                                ></gupo-input-number>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div v-if="selected.type" class="item questionItem">
                <div class="setUp">关联字段</div>
                <gupo-select
                    allow-create
                    default-first-option
                    filterable
                    v-loading="businessOptionsLoading"
                    :value="selected.business_field ? selected.business_field.field : selected.business_field_key"
                    @input="handleBusinessInput"
                    @change="handleBusinessChange($event, selected)"
                    clearable
                    placeholder="请选择"
                    size="small"
                >
                    <gupo-option
                        v-for="(item, index) in businessOptions"
                        :key="item.field + '-' + index"
                        :label="item.field_name"
                        :value="item.field"
                    >
                    </gupo-option>
                </gupo-select>
            </div>
        </div>
    </div>
</template>
<script>
import { Tooltip } from 'gupo-components'
import { getBusinessOptions } from '@/views/question/service'

const VALIDATE = {
    NUMBER: 'number',
    CHINESE: 'chinese',
    IDCARD: 'idcard',
    PHONE: 'phone',
    label: {
        number: {
            name: '数字',
            value: 'number',
            config: {
                type: 'number',
                placeholder: '请输入数字',
                min: 0,
                max: 0,
            },
        },
        chinese: {
            name: '中文',
            value: 'chinese',
            config: {
                regexp: `[\\u3400-\\u4DBF\\u4E00-\\u9FFF\\uF900-\\uFAFF]+`,
                placeholder: '请输入中文',
                maxlength: 0,
            },
        },
        idcard: {
            name: '身份证号码',
            value: 'idcard',
            config: {
                type: 'number',
                placeholder: '请输入身份证号码限大陆地区',
                maxlength: 18,
            },
        },
        phone: {
            name: '手机号',
            value: 'phone',
            config: {
                type: 'tel',
                placeholder: '请输入手机号限大陆地区',
                maxlength: 11,
            },
        },
    },
}

const VALIDATE_SELECT = {
    LENGTH: 'length',
    label: {
        length: {
            name: '数量',
            value: 'length',
            config: {
                type: 'length',
                min: 0,
                max: 0,
            },
        },
    },
}
export default {
    components: {
        Tooltip,
    },
    props: {
        selected: {
            type: Object,
            required: true,
        },
    },
    watch: {
        selected: {
            handler(newVal, oldVal) {
                this.validateValue = { ...JSON.parse(this.selected.validate || '{}') }
            },
        },
    },
    data() {
        return {
            validate: {
                textarea: VALIDATE,
                select: VALIDATE_SELECT,
            },
            validateValue: {},
            businessOptions: [],
            businessOptionsLoading: false,
        }
    },
    mounted() {
        this.getBusinessOptions()
    },
    methods: {
        handleValidateChange(e, type) {
            console.log(e, type, 11)
            const _value = Object.keys(this.validate[type].label).includes(e)
                ? Object.values(this.validate[type].label).find((v) => v.value === e)
                : this.validateValue
            this.selected.validate = JSON.stringify(_value.value ? _value : {})
            this.validateValue = { ...this.validateValue, ..._value }
            this.$store.commit('validate/setUpdateKey', +new Date())
        },
        async getBusinessOptions() {
            this.businessOptionsLoading = true
            const { data } = await getBusinessOptions()
            this.businessOptionsLoading = false
            this.businessOptions = data
        },
        handleBusinessInput(key) {
            this.selected.business_field = this.businessOptions.find((v) => v.field === key) || {
                field: key,
                field_name: '自定义',
            }
        },
        handleBusinessChange(key, selected) {
            // selected.business_field = this.businessOptions.find(v => v.field === key)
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

.questionRights {
    font-size: 14px;

    .item {
        padding: 0 10px;
        margin-top: 15px;

        &.title {
            text-align: center;
        }

        &.questionItem {
            .setUp {
                display: inline-block;
                margin-right: 10px;
                vertical-align: middle;
            }

            .el-select {
                display: inline-block;
                width: calc(100% - 70px);
                vertical-align: middle;
            }
        }

        &.questionAnswer {
            .setUp {
                display: inline-block;
                width: calc(100% - 55px);
                margin-right: 10px;
                vertical-align: middle;
            }

            .answerScoreUl {
                overflow-y: auto;
                max-height: 450px;
                li {
                    display: flex;
                    margin-top: 15px;
                    list-style: none;
                    justify-content: space-between;
                    align-items: baseline;

                    p {
                        display: inline-block;
                        padding: 0 16px;
                        margin-right: 16px;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                        vertical-align: middle;

                        &:nth-last-of-type(1) {
                            padding: 0 0 0 10px;
                        }
                    }

                    .el-input {
                        display: inline-block;
                        width: calc(100% - 30px);
                        margin-right: 8px;
                        vertical-align: middle;
                    }
                }
            }

            &:nth-last-of-type(1) {
                padding-bottom: 20px;
            }
        }
    }
}
</style>
