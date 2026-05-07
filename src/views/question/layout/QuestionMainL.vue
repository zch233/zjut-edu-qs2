<template>
    <div class="questionMins">
        <gupo-form style="position: relative; height: 100%" :model="formModel">
            <div class="noquestion" v-if="store.questions.length == 0" @dragover="allowDrop">
                <span>点击题型，把题型拖入此区域</span>
            </div>
            <draggable handle=".handle" :list="store.questions" group="type" v-bind="dragOptions" style="height: 100%">
                <transition-group
                    type="transition"
                    :name="!drag ? 'flip-list' : null"
                    style="display: block; overflow: auto; height: 100%"
                    :group="{ name: 'question' }"
                >
                    <QuestionItem
                        v-for="(item, index) in store.questions"
                        :key="index"
                        :index="index"
                        :item="item"
                        :questions="store.questions"
                        :selectIndex="selectIndex"
                        :style="{ display: sort === index ? 'block' : 'none' }"
                        :class="!store.preview && selectIndex == index ? 'on' : ''"
                        @click="onSelected(item, index)"
                        @logic="onOpenLogicDialog(index)"
                        @remove="remove(index)"
                        @questionCopy="questionCopy(index)"
                        :isEdit="!store.preview"
                    />
                </transition-group>
            </draggable>
        </gupo-form>
        <QuestionLogicDialog :visible.sync="logicVisible">
            <el-divider></el-divider>
            <QuestionLogic :store="store" :selectIndex="selectIndex" @close="logicVisible = false" />
        </QuestionLogicDialog>
    </div>
</template>

<script>
import draggable from 'vuedraggable'
import QuestionItem from '../components/QuestionItem.vue'
import QuestionLogic, { QuestionLogicDialog } from '../components/QuestionLogic'
import _ from 'lodash'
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
        sort: Number,
    },
    name: 'QuestionMain',
    components: {
        QuestionItem,
        draggable,
        QuestionLogicDialog,
        QuestionLogic,
    },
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
                disabled: this.store.preview,
                ghostClass: 'ghost',
            }
        },
    },
    data() {
        return {
            logicVisible: false,
            drag: false,
            selectIndex: -1,
        }
    },
    methods: {
        onOpenLogicDialog(index) {
            this.store.selectedIndex = index
            this.store.setQuestionLogicStore()
            this.logicVisible = true
        },
        remove(index) {
            this.store.questions.splice(index, 1)
        },
        questionCopy(index) {
            this.store.questions.splice(index, 0, _.cloneDeep(this.store.questions[index]))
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
</style>
