<template>
    <div class="questionMins">
        <!-- <gupo-tabs v-if="store.preview" v-model="activeName" style="background: #fff" @tab-click="handleClick">
            <gupo-tab-pane v-for="(item, index) of tabs" :key="index" :label="item.title" :name="item.question_id + ''"></gupo-tab-pane>
        </gupo-tabs> -->
        <el-form style="position: relative; height: 100%" ref="formRef" :model="formModel">
            <div class="noquestion" v-if="store.questions.length == 0 && !store.preview" @dragover="allowDrop">
                <span>点击题型，把题型拖入此区域</span>
            </div>
            <draggable handle=".handle" :list="store.questions" group="type" v-bind="dragOptions" style="height: 100%">
                <transition-group
                    type="transition"
                    :name="!drag ? 'flip-list' : null"
                    style="display: block; overflow: auto; height: 100%"
                    :group="{ name: 'question' }"
                    class="questionMainScrollWrapper"
                >
                    <QuestionItem
                        v-for="(item, index) in store.questions"
                        :key="item.uuid"
                        :questions="store.questions"
                        :index="index"
                        :item="item"
                        :selectIndex="selectIndex"
                        @click="onSelected(item, index)"
                        @logic="onOpenLogicDialog(index)"
                        @remove="remove(index)"
                        @questionCopy="questionCopy(index)"
                        :isEdit="!store.preview"
                        :disabled="disabled"
                        :class="{ on: !store.preview && selectIndex == index }"
                        :style="{'pointer-events': store.status_code === 'published' ? 'none' : 'auto'}"
                    />
                    <!-- <Test
                        v-for="(item, index) in store.questions"
                        :key="index"
                        :item="item"
                    >
                    </Test> -->
                </transition-group>
            </draggable>
        </el-form>
<!--        <div class="mask" v-if="store.status_code === 'published'" @click.stop></div>-->
        <QuestionLogicDialog :visible.sync="logicVisible">
            <el-divider></el-divider>
            <QuestionLogic :store="store" :selectIndex="selectIndex" @close="logicVisible = false" :key="logicKey" />
        </QuestionLogicDialog>
    </div>
</template>

<script>
import draggable from 'vuedraggable'
import QuestionItem from '../components/QuestionItem.vue'
import QuestionLogic, { QuestionLogicDialog } from '../components/QuestionLogic'
import _ from 'lodash'
import Test from '../components/test.vue'
export default {
    props: {
        store: {
            type: Object,
            required: true,
        },
        setHeight: {
            type: Boolean,
            default: true,
        },
        disabled: {
            type: Boolean,
            default: false,
        }
    },
    name: 'QuestionMain',
    components: {
        QuestionItem,
        draggable,
        QuestionLogicDialog,
        QuestionLogic,
        Test
    },
    // watch: {
    //     'props.store': {
    //         handler() {
    //             console.log('题目变化')
    //             this.store.questions.forEach(item => {
    //                 item.show = true
    //             })
    //         },
    //         immediate: true,
    //         deep: true,
    //     },
    // },
    computed: {
        formModel() {
            const model = this.store.questions.reduce((prev, cur) => {
                prev[cur.uuid] = cur.input_value
                return prev
            }, {})
            return model
        },
        dragOptions() {
            return {
                animation: 200,
                group: 'description',
                disabled: this.store.preview || this.store.status_code === 'published',
                ghostClass: 'ghost',
            }
        },
        tabs() {
            let tabs = []
            this.store.questions.forEach(item => {
                if(item.type == 'tab') {
                    tabs.push(item)
                }
            })
            return tabs
        }
    },
    data() {
        return {
            logicVisible: false,
            drag: false,
            selectIndex: -1,
            logicKey: 1,
            // activeName: ''
        }
    },
    methods: {
        onOpenLogicDialog(index) {
            this.store.selectedIndex = index
            this.store.setQuestionLogicStore()
            this.logicKey++
            this.logicVisible = true
            // this.$nextTick(() => {
            //     this.logicVisible = true
            // })
        },
        remove(index) {
            this.store.questions.splice(index, 1)
        },
        questionCopy(index) {
            this.store.copy(index)
            this.$message('复制成功')
        },
        /**
         * name: onSelected
         * description: 选中某一项题目
         */
        onSelected(item, index) {
            // console.log('onSelected', this.store.questions)
            this.selectIndex = index
            this.store.selectedIndex = index
            this.store.selected = item
            // this.$nextTick(() => {
            //     this.$set(this.store, 'selected', item)
            // })
        },
        allowDrop(ev) {
            // 允许区域拖拽
            ev.preventDefault()
        },
        // tabs点击,滚动到对应分页
        // handleClick(e) {
        //     console.log('点击', e.name, this.store.questions)
        //     // let index = 0
        //     let choseItem = false
        //     for (var i = 0; i<this.store.questions.length; i++) {
        //         if (this.store.questions[i].type == 'tab') {
        //             if (this.store.questions[i].question_id == e.name) {
        //                 choseItem = true
        //             } else {
        //                 choseItem = false
        //             }
        //         }
        //         console.log('循环')
        //         this.store.questions[i].show = choseItem
        //     }
        //     // var qt = document.body.querySelectorAll('.preview-modal div.questionItem')
        //     // qt[index].parentElement.scrollTop = qt[index].offsetTop
        // },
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

.noquestion {
    position: absolute;
    width: 95%;
    height: 120px;
    margin: 20px;
    line-height: 120px;
    text-align: center;
    border: 1px dashed #969696;
    border-radius: 16px;
}

.questionMins {
    position: relative;
    /deep/ .questionItem {
        ::v-deep .el-form {
            height: 100%;
        }
        margin-bottom: 16px;
        // position: relative;
        // padding: 15px 20px;
        // background: #fff;
        // border-bottom: 10px solid #f5f7f9;
    }

    /deep/ .ghost {
        opacity: 0.5;

        img {
            display: inline-block;
            width: 8px;
            margin: 0 10px;
            vertical-align: middle;
        }
    }

    span {
        min-height: 130px;
    }
}
.mask {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    display: inline-block;
    width: 100%;
    height: 100%;
    overflow: auto;
    vertical-align: top;
    background-color: transparent;
    z-index: 2;
}
</style>
