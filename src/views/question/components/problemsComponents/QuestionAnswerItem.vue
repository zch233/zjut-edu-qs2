<template>
    <div class="chooseItem" :class="{ edit: isEdit, disabled: disabled }">
        <div @click="isEdit && onSelect()" style="display: flex; justify-content: flex-start; align-items: center; padding: 4px">
            <component :is="type" :label="item" :class="disabled ? 'checkHidden' : ''">
                <div style="display: flex">
                    <!-- {{ item.text }} -->
                    <TextChangeInput
                        v-model="item.text"
                        ref="input"
                        :item="item"
                        :isEdit="isEdit"
                        default="请输入选项说明"
                        disabled
                    />
                </div>
            </component>
            <div class="append_textarea" v-if="item.is_append_textarea === 1">
                <el-input-number
                    v-if="item.custom_setting && item.custom_setting.validate === 'number'"
                    size="small"
                    v-model="item.input_value"
                    placeholder="请输入"
                ></el-input-number>
                <el-input v-else size="small" v-model="item.input_value" placeholder="请输入"></el-input>
            </div>
            <div class="unit_text" v-if="item.custom_setting && item.custom_setting.unit">
                {{ item.custom_setting.unit }}
            </div>
            <div class="append_textarea" v-if="item.is_append_select === 1">
                <gupo-select
                    v-model="item.custom_setting.select_value"
                    :multiple="item.custom_setting.selectType === 'checkbox'"
                    clearable
                    placeholder="请选择"
                    size="small"
                >
                    <gupo-option v-for="item in item.custom_setting.options" :key="item" :label="item" :value="item">
                    </gupo-option>
                </gupo-select>
            </div>
        </div>
        <p class="name" :style="{ right: isOne ? '-40px' : '-80px' }">
            <el-popover placement="top" width="250" trigger="click" ref="popover">
                <QuestionItemSetting :item="item" :close="close" />
                <i class="el-icon-setting" slot="reference"></i>
            </el-popover>
            <i class="el-icon-delete" @click="$emit('delete')" v-if="!isOne"></i>
        </p>
        <div class="mover handle"> <img src="@/assets/images/drag2.png" alt="" style="width: 6px" /><i>长按拖住</i></div>
    </div>
</template>

<script>
import TextChangeInput from '@/components/TextChangeInput'
import QuestionItemSetting from './QuestionIitemSetting.vue'
export default {
    props: {
        index: {
            type: Number,
        },
        item: {
            type: Object,
        },
        isOne: {
            type: Boolean,
        },
        type: {
            type: String,
        },
        isEdit: {
            type: Boolean,
            default: true,
        },
        disabled: {
            type: Boolean,
            default: false,
        },
    },
    components: {
        TextChangeInput,
        QuestionItemSetting,
    },
    data() {
        return {
            itemSettingVisible: false,
        }
    },
    created() {
        console.log(this.item, '我是item')
    },
    methods: {
        onSelect() {
            // console.log(this.$refs)
            this.$refs.input.focus()
            this.$emit('select')
        },
        close() {
            this.$refs.popover.doClose()
            // console.log(this.item.is_append_textarea)
        },
    },
}
</script>

<style lang="less" scoped>
::v-deep .el-radio {
    display: contents;
    margin-right: 0;
}

img {
    display: inline-block;
    width: 20px;
    margin-right: 10px;
    vertical-align: middle;
}

/deep/ .el-checkbox {
    line-height: 30px;
}
/deep/ .checkHidden .el-checkbox__input,
/deep/ .checkHidden .el-radio__input {
    // display: none;
}

.chooseItem {
    position: relative;
    width: 80%;
    padding: 0 5px;
    margin-top: 5px;
    margin-left: 15px;
    list-style: none;
    border: 1px dashed #fff;

    p.name {
        display: inline-block;
        width: calc(100% - 30px);
        height: 30px;
        padding: 0 15px;
        line-height: 30px;
        vertical-align: middle;

        &:focus {
            outline: #fff;
        }

        &:nth-last-of-type(1) {
            position: absolute;
            top: 50%;
            right: -80px;
            display: none;
            width: auto;
            transform: translateY(-35%);

            i {
                display: inline-block;
                margin-left: 20px;
                font-size: 16px;
            }
        }
    }

    &.edit:hover {
        border-color: #aaa;

        p.name {
            &:nth-last-of-type(1) {
                display: block;

                i {
                    font-size: 16px;
                }
            }
        }

        .mover {
            display: block;
        }
    }

    &.on {
        background: #f4f4f4;
        // border-color: #aaa;

        p.name {
            &:nth-last-of-type(1) {
                display: block;
            }
        }

        .mover {
            display: block;
        }

        .setUp {
            display: block;
        }
    }

    .mover {
        position: absolute;
        top: 50%;
        left: -15px;
        z-index: 1;
        display: none;
        width: 32px;
        padding-right: 5px;
        margin-right: 0;
        transform: translateY(-50%);

        i {
            position: absolute;
            top: -40px;
            left: 0;
            display: none;
            width: 64px;
            height: 34px;
            font-size: 12px;
            font-style: initial;
            line-height: initial;
            line-height: 34px;
            color: #fff;
            text-align: center;
            background: #303133;
            border-radius: 8px;

            &::after {
                position: absolute;
                top: 34px;
                left: 8px;
                display: block;
                width: 0;
                height: 0;
                border-color: #303133 transparent transparent;
                border-style: solid;
                border-width: 8px;
                content: '';
            }
        }

        &:hover {
            i {
                display: block;
            }
        }
    }

    img {
        display: inline-block;
        width: 6px;
        margin-right: 0px;
        vertical-align: middle;
    }

    .append_textarea {
        display: inline-block;
        // width: 15%;
    }

    .unit_text {
        padding: 0 10px;
        font-size: 14px;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
    }
}

.disabled {
    margin-left: 0;
}
</style>
