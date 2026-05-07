<template>
    <div>
        <component
            class="choose"
            :is="groupType.get(item.type).group"
            v-model="item.input_value"
            v-if="item.options.length"
            @change="nihaoChange"
        >
            <draggable v-model="item.options" v-bind="dragOptions" group="text" handle=".handle">
                <transition-group type="transition">
                    <div v-for="(ele, index) in item.options" :key="index">
                        <QuestionAnswerItem
                            :item="ele"
                            :isOne="item.options.length === 1"
                            :index="index"
                            :type="groupType.get(item.type).item"
                            :class="currentIndex == index && questionCurrentIndex === selectIndex ? 'on' : ''"
                            :isEdit="isEdit"
                            :disabled="disabled"
                            @delete="removeData(index)"
                            @select="selected(index, ele)"
                        />
                        <div class="desc-input">
                            <p :class="{ edit: isEdit }">
                                <TextChangeInput
                                    v-model="ele.descpt"
                                    v-if="ele.desc || ele.descpt"
                                    size="mini"
                                    :isEdit="isEdit"
                                    :isDesc="true"
                                />
                            </p>
                        </div>
                    </div>
                </transition-group>
            </draggable>
        </component>
        <!-- <div v-else>
            <span style="margin-left: 16px; color: red">请添加选项!</span>
        </div> -->
        <div class="add" @click="addData" v-if="isEdit">
            <i class="el-icon-circle-plus-outline"></i>
            <span>添加选项</span>
        </div>
    </div>
</template>

<script>
import QuestionAnswerItem from './QuestionAnswerItem.vue'
import TextChangeInput from '@/components/TextChangeInput'
import draggable from 'vuedraggable'
import { QuestionAnswer } from '../../store'
const groupType = new Map([
    [
        'radio',
        {
            group: 'el-radio-group',
            item: 'el-radio',
            value: '',
        },
    ],
    [
        'checkbox',
        {
            group: 'el-checkbox-group',
            item: 'el-checkbox',
            value: [],
        },
    ],
])
export default {
    props: {
        item: {
            type: Object,
        },
        isEdit: {
            type: Boolean,
            default: true,
        },
        disabled: {
            type: Boolean,
            default: false,
        },
        questionCurrentIndex: {
            type: Number,
        },
        selectIndex: {
            type: Number,
        },
    },
    components: {
        QuestionAnswerItem,
        TextChangeInput,
        draggable,
    },
    computed: {
        dragOptions() {
            return {
                animation: 200,
                group: 'description',
                disabled: !this.isEdit,
                ghostClass: 'ghost',
            }
        },
    },
    watch: {
        'item.type': {
            handler(type) {
                this.item.input_value = this.groupType.get(type).value
            },
            immediate: true,
        },
    },
    data() {
        return {
            // isDragging: false,
            count: 0,
            currentIndex: -1,
            groupType: groupType,
            groupValue: '',
        }
    },
    mounted() {
        this.count = this.item.options.length
        if (this.disabled) {
            if (this.item.type === 'radio') {
                this.item.input_value = this.item.options[0]
            } else {
                this.item.input_value = this.item.options
            }
        }
    },
    methods: {
        nihaoChange(value) {
            console.log(value)
            console.log(this.item.input_value)
            console.log(this.item)
        },
        /** 选择某一个项题目设置 */
        selected(index, ele) {
            console.log('nihao')
            // debugger
            if (this.currentIndex != -1) {
                this.item.options[this.currentIndex].popover = false
            }
            this.currentIndex = index
            // ele.popover = false
        },
        /** 添加数据 */
        addData() {
            this.count++
            this.item.options.push(
                new QuestionAnswer({
                    type: 'text',
                    text: '选项' + this.count,
                })
            )
            // Object.assign(
            //     {
            //         custom_setting: {
            //             // unit: '',
            //             // validate: ''
            //         }
            //     },
            // )
            console.log('item', this.item)
        },
        /** 删除数据 */
        removeData(index) {
            this.item.options.splice(index, 1)
        },
    },
}
</script>

<style lang="less" scoped>
.add {
    // margin: 15px 20px 0;

    &:hover {
        cursor: pointer;
    }

    i {
        display: inline-block;
        font-size: 18px;
        color: #409eff;
        vertical-align: middle;
    }

    span {
        display: inline-block;
        margin-left: 5px;
        font-size: 16px;
        color: #409eff;
    }
}

.choose {
    width: 100%;
    cursor: pointer;
    ::v-deep .el-radio__label {
         width: 100%;
    }
}
::v-deep .el-checkbox {
    width: 100%;
}
::v-deep .el-checkbox__label {
    width: 100%;
}
::v-deep .el-radio__label {
    // width: 100%;
    padding: 0 15px;
    font-weight: normal;
}

.desc-input {
    width: 60%;
    margin: 8px 0;
    font-size: 14px;
    background: rgb(247, 248, 250);

    p {
        width: 100%;
        padding-left: 8px;
        border: 1px dashed #fff;

        &.edit:hover {
            // background: #aaa;
            border-color: #aaa;
        }
    }
}

::v-deep .el-radio__input.is-checked + .el-radio__label,
.el-checkbox__input.is-checked + .el-checkbox__label {
    color: #1c1c1c;
}
</style>
