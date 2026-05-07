<template>
    <gupo-form-item class="questionItem" ref="formItemRef" :prop="item.uuid" :key="updateKey" :rules="currentRules" :class="{ disabled: disabled }">
        <div v-if="!disabled" class="move handle" :class="{ edit: !isEdit }"> <img src="@/assets/images/2.png" alt="" /></div>
        <div v-on="$listeners" :tabindex="index" style="width: 100%">
            <!-- 操作栏 -->
            <div class="sure cf">
                <div class="left">
                    <!--                    分页-->
                    <div v-if="item.type === 'tab'">
                        [第 {{pagingList.indexOf(index)+1}}页/共{{pagingList.length}}页]
                    </div>
                    <!--标题--> 
                    <div class="left-title" :class="{ required: item.is_required }">
                        <span v-if="item.type != 'tab'">{{ questionOrder(index) }}.</span>
                        <p style="display: flex" :class="{ edit: isEdit }">
                            <TextChangeInput v-model="item.title" type="textarea" :isEdit="isEdit" maxlength="100" />
                        </p>
                        <span class="checkBox" v-if="item.type === 'checkbox'">(多选)</span>
                    </div>

                    <div class="desc-input" v-if="Number(item.  is_open_descpt)">
                        <p>
                            <TextChangeInput v-model="item.descpt" size="mini" :isEdit="isEdit" />
                        </p>
                    </div>
                </div>
                <!-- 右侧逻辑 -->
                <div class="right" v-if="isEdit">
                    <gupo-button v-if="item.type != 'tab'" type="text" @click="$emit('logic')">逻辑</gupo-button>
                    <gupo-button v-if="item.type != 'tab'" type="text" @click="$emit('questionCopy')">复制</gupo-button>
                    <Popover placement="top" width="160" v-model="deleteVisible">
                        <p>确定删除吗？</p>
                        <div style="margin: 0; text-align: right">
                            <el-button size="mini" type="text" @click="deleteVisible = false">取消</el-button>
                            <el-button
                                type="primary"
                                size="mini"
                                @click="
                                    () => {
                                        ;(deleteVisible = false), $emit('remove')
                                    }
                                "
                                >确定</el-button
                            >
                        </div>
                        <gupo-button type="text" slot="reference" style="margin-left: 8px">删除</gupo-button>
                    </Popover>
                </div>
            </div>
            <!-- Main -->
            <component
                v-if="item.type != 'tab'"
                :is="groupType.get(item.optionsType)"
                :item="item"
                :isEdit="isEdit"
                :disabled="disabled"
                :selectIndex="selectIndex"
                :questionCurrentIndex="index - 1"
            />
        </div>
    </gupo-form-item>
</template>

<script>
import TextChangeInput from '@/components/TextChangeInput'
import { groupType } from '../store'
import {Popover} from 'element-ui'
import { mapState } from 'vuex'

export default {
    props: ['index', 'item', 'isEdit', 'selectIndex', 'disabled','questions'],
    components: {
        TextChangeInput,
        Popover,
    },
    data() {
        return {
            groupType: groupType,
            groupValue: '',
            deleteVisible: false,
            rules: [],
        }
    },
    mounted() {
        console.log(this.questions, '我是questions');
    },
    computed:{
        ...mapState({
            updateKey: (state) => state.validate.updateKey
        }),
        // 获取是分页的下标识
        pagingList(){
            let arr = []
            this.questions.forEach((item,index) => {
                if(item.type =="tab"){
                    arr.push(index)
                }
            })
            return arr
        },
        currentRules() {
            return this.$store.state.validate.validateMap[this.item.validate] || []
            // return []
        },
    },
    methods: {
        questionOrder(id){
            let serialNumber = 0
            // 计算问题编号
            this.questions.forEach((item,index)=>{
                if(id == index){
                    serialNumber = index- this.pagingList.filter(item=> item<index).length
                }
            })
            return serialNumber +1
        },
    },
}
</script>

<style lang="less" scoped>
/deep/ .el-form-item__error {
    padding-left: 45px;
}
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

.questionItem {
    position: relative;
    padding: 5px 20px;
    // padding-bottom: 30px;
    margin: 0;
    background: #fff;
    // border-bottom: 10px solid #f5f7f9;
    // .move.handle {
    //     visibility: hidden;
    //     &.edit{
    //         visibility: hidden;
    //     }
    // }
    ::v-deep .el-form-item__content {
        display: flex;
        .move {
            padding-top: 4px;
            margin-right:10px;
            width: 20px;
            visibility: hidden;
            img {
                width: 18px;
                // margin-top: 6px;
            }
        }
    }
    // cursor: move; 
    .desc-input {
        width: 60%;
        margin: 8px 16px;
        font-size: 14px;
        background: rgb(247, 248, 250);

        p {
            width: 100%;
            padding-left: 8px;
            border: 1px dashed #fff;

            &:hover {
                // background: #aaa;
                border-color: #aaa;
            }
        }
    }

    position: relative;
    padding: 15px 20px;
    padding-bottom: 30px;
    margin: 0;
    background: #fff;
    // border-bottom: 10px solid #f5f7f9;
    &.on {
        border: 1px solid #2672ff;
    }

    &:hover {
        ::v-deep .el-form-item__content {
            .move {
                visibility: visible;
                &.edit{
                    visibility: hidden;
                }
            }
        }
        .sure {
            p {
                &:nth-child(2) {
                    display: block;
                }
            }
        }
    }

    .sure {
        width: 100%;

        .left {
            float: left;
            width: calc(100% - 150px);

            .left-title {
                display: flex;

                span{
                    word-break: normal;
                }

                &.required::before {
                    display: inline-block;
                    // margin-right: 4px;
                    color: #f56c6c;
                    content: '*';
                    position: absolute;
                    left: 20px;
                }
            }

            p {
                width: 100%;
                padding-left: 8px;
                border: 1px dashed #fff;

                &.edit:hover {
                    // background: #aaa;
                    border-color: #aaa;
                }
            }
            .checkBox {
                height: 32px;
                min-width: 38px;
            }
        }

        .right {
            float: right;
            width: 150px;
            text-align: right;
        }
    }
}
.disabled {
    pointer-events: none;
    .sure {
        margin-bottom: 10px;
    }
    .left {
        width: auto!important;
        p {
            border: none!important;
        }
    }
    .left-title {
        border-radius: 4px;
        background-color: #EAF6FF;
        padding: 0 20px;
        &.required::before {
            content: ''!important;
        }
    }
}
</style>
