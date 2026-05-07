<template>
    <div class="setUp">
        <div class="chooseSetUp">
            <p>选项设置</p>
            <i class="el-icon-close" @click="close"></i>
        </div>
        <div class="chooseType">
            <p>选项类型</p>
            <gupo-radio-group class="choose" v-model="item.type">
                <gupo-radio label="text">文字</gupo-radio>
                <gupo-radio label="img"><span>图片</span><span v-if="false">上传</span></gupo-radio>
                <gupo-radio label="text_img"><span>文字+图片</span><span v-if="false">上传</span></gupo-radio>
                <gupo-radio label="img-uploader">图片上传</gupo-radio>
            </gupo-radio-group>
        </div>
        <div class="chooseItem">
            <p>业务key值</p>
            <gupo-input v-model="item.business_field" size="mini" placeholder="请输入"> </gupo-input>
        </div>
        <div class="chooseItem">
            <p>选项说明</p>
            <gupo-switch v-model="item.desc" :active-value="1" :inactive-value="0" @change="handleDescChange"> </gupo-switch>
        </div>
        <div class="chooseItem">
            <p>在选项后增加填空框</p>
            <gupo-switch v-model="item.is_append_textarea" :active-value="1" :inactive-value="0" @change="appendChange">
            </gupo-switch>
        </div>
        <div v-if="item.is_append_textarea === 1">
            <div class="chooseItem">
                <p> - 是否必填</p>
                <gupo-switch
                    v-if="item.custom_setting"
                    v-model="item.custom_setting.required"
                    :active-value="true"
                    :inactive-value="false"
                >
                </gupo-switch>
            </div>
            <div class="chooseItem">
                <p> - 验证规则</p>
                <gupo-select
                    v-if="item.custom_setting"
                    v-model="item.custom_setting.validate"
                    clearable
                    placeholder="请选择"
                    size="small"
                >
                    <gupo-option v-for="item in validate" :key="item.value" :label="item.name" :value="item.value"> </gupo-option>
                </gupo-select>
            </div>
            <div class="chooseItem">
                <p> - 单位</p>
                <gupo-input placeholder="请输入" v-if="item.custom_setting" v-model="item.custom_setting.unit" size="small" />
            </div>
        </div>
        <div class="chooseItem">
            <p>在选项后增加选择框</p>
            <gupo-switch v-model="item.is_append_select" :active-value="1" :inactive-value="0" @change="appendChange2">
            </gupo-switch>
        </div>

        <div v-if="item.is_append_select === 1">
            <div class="chooseItem">
                <p> - 是否必填</p>
                <gupo-switch
                    v-if="item.custom_setting"
                    v-model="item.custom_setting.required"
                    :active-value="true"
                    :inactive-value="false"
                >
                </gupo-switch>
            </div>
            <div class="chooseItem">
                <p> - 单多选</p>
                <gupo-select
                    v-if="item.custom_setting"
                    v-model="item.custom_setting.selectType"
                    clearable
                    placeholder="请选择"
                    size="small"
                >
                    <gupo-option v-for="item in validate2" :key="item.value" :label="item.name" :value="item.value">
                    </gupo-option>
                </gupo-select>
            </div>
            <div class="chooseItem" v-for="(option, index) in item.custom_setting.options" :key="index">
                <p> - 选项{{ index + 1 }}</p>
                <div v-if="item.custom_setting" style="margin-left: auto; margin-right: 4px">
                    <el-button
                        @click="item.custom_setting.options.splice(index, 1)"
                        style="padding: 2px; font-size: 8px"
                        size="mini"
                        type="danger"
                        icon="el-icon-minus"
                        circle
                        v-if="item.custom_setting.options.length > 1"
                    ></el-button>
                    <el-button
                        @click="item.custom_setting.options.push('')"
                        style="padding: 2px; font-size: 8px"
                        size="mini"
                        type="success"
                        icon="el-icon-plus"
                        circle
                    ></el-button>
                </div>
                <gupo-input
                    placeholder="请输入"
                    v-if="item.custom_setting"
                    v-model="item.custom_setting.options[index]"
                    size="small"
                />
            </div>
        </div>
        <div class="chooseItem">
            <p>选项排他</p>
            <gupo-switch v-model="item.is_exclusive" :active-value="1" :inactive-value="0"> </gupo-switch>
        </div>
    </div>
</template>

<script>
// import Vue from 'vue'
import store from '@/store'

export default {
    props: ['item', 'close'],
    data() {
        return {
            store,
            isShow: false,
            num: 0,
            // twst
            questionAnswer: '',
            radio: 1,
            // 弹窗显隐
            show: false,
            validate: [
                {
                    name: '数字',
                    value: 'number',
                },
            ],
            validate2: [
                {
                    name: '单选',
                    value: 'radio',
                },
                {
                    name: '多选',
                    value: 'checkbox',
                },
            ],
        }
    },
    methods: {
        handleDescChange(val) {
            if (val === 0) {
                this.item.descpt = ''
            }
            // console.log(val)
        },
        setUp(index) {
            this.num = index
            this.show = true
            // console.log(123)
        },
        appendChange() {
            this.item.custom_setting.validate = ''
            this.item.custom_setting.unit = ''
        },
        appendChange2() {
            this.item.custom_setting.selectType = ''
            this.item.custom_setting.options = ['']
        },
    },
}
</script>

<style lang="less" scoped>
.setUp {
    // position: absolute;
    // top: 50px;
    // right: 20px;
    // z-index: 1;
    // display: none;
    // width: 260px;
    // padding: 0 15px 20px;
    // background: #fff;
    // box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16);

    .chooseSetUp {
        position: relative;
        border-bottom: 1px solid #ebeef5;

        p {
            padding: 15px 0;
        }

        i {
            position: absolute;
            top: 50%;
            right: 0;
            color: #ccd3d9;
            transform: translateY(-50%);
        }
    }

    .chooseType {
        p {
            padding: 15px 0 0;
        }

        .choose {
            width: 100%;

            /deep/ .el-radio {
                position: relative;
                display: block;
                padding: 5px 0;
                margin-top: 5px;

                .el-radio__label {
                    span:nth-child(2) {
                        position: absolute;
                        top: 50%;
                        right: 0;
                        padding: 5px 8px;
                        color: #666;
                        border: 1px solid #d9d9d9;
                        border-radius: 5px;
                        transform: translateY(-50%);
                    }
                }
            }
        }
    }

    .chooseItem {
        position: relative;
        margin-top: 15px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        p {
            font-size: 14px;
        }

        .el-switch {
            position: absolute;
            top: 50%;
            right: 0;
            transform: translateY(-50%);
        }

        .el-select {
            width: 100px;
        }
        .el-input {
            width: 100px;
        }
    }
}
</style>
