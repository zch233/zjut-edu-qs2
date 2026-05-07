<template>
    <div class="questionLefts" tabindex="questionLefts">
        <gupo-tabs :key="store.status_code" class="elTabs" ref="tabs" v-model="activeName">
            <!-- 题型 -->
            <gupo-tab-pane v-if="store.status_code !== 'published'" label="题型" name="1" style="padding-bottom: 16px">
                <draggable
                    class="dragArea list-group"
                    :list="store.options"
                    :group="{ name: 'type', pull: 'clone', put: false }"
                    :sort="false"
                    :clone="cloneQuestion"
                >
                    <div
                        class="questionItem"
                        v-for="(item, index) in store.options"
                        :key="index"
                        @dblclick.prevent="cloneQuestion(item, 'manually')"
                    >
                        <img :src="item.src" alt="" />
                        <span>{{ item.name }}</span>
                    </div>
                </draggable>
            </gupo-tab-pane>
            <!-- 大纲 -->
            <gupo-tab-pane label="大纲" :name="store.status_code === 'published' ? '1' : '2'">
                <ul class="questionUl">
                    <draggable class="dragArea list-group" :list="store.questions">
                        <transition-group type="transition" name="flip-list">
                            <!-- <li class="active">2.题目题目题目题目题目题目</li> -->
                            <li v-for="(item, index) in processedQuestions" :key="index">
                                <Tooltip
                                    effect="dark"
                                    :content="`${item.displayPrefix} ${item.item.title}`"
                                    placement="top-start"
                                >
                                    <p style="cursor: pointer" @click="scroll(item.rawIndex)">{{ item.displayPrefix }}{{ item.item.title }}</p>
                                </Tooltip>
                            </li>
                        </transition-group>
                    </draggable>
                </ul>
            </gupo-tab-pane>
        </gupo-tabs>
    </div>
</template>
<script>
import draggable from 'vuedraggable'
import { QuestionNode } from '../store'
import { Tooltip } from 'gupo-components'
export default {
    props: {
        store: {
            type: Object,
            required: true,
        },
    },
    name: 'QuestionLeft',
    components: {
        draggable,
        QuestionNode,
        Tooltip,
    },
    computed: {
        processedQuestions() {
            let validIndex = 0 // 有效序号（跳过tab类型）
            return this.store.questions.map((item, rawIndex) => {
                // 只有非tab类型的项，才递增有效序号
                if (item.type !== 'tab') {
                    validIndex++
                }
                return {
                    item: item, // 原始数据项
                    rawIndex: rawIndex, // 原始索引（传给scroll方法）
                    displayPrefix: item.type === 'tab' ? '◆ ' : `${validIndex}.`,
                }
            })
        },
    },
    data() {
        return {
            activeName: '1',
            count: 0,
            indexDisplay: 0,
        }
    },
    methods: {
        //开始拖拽
        cloneQuestion(item, type) {
            const _item = new QuestionNode({
                ...item,
                id: this.count++,
            })
            if (type === 'manually') {
                this.store.questions.splice(this.store.questions.length, 0, _item)
                this.$nextTick(() => {
                    document.querySelector('.questionMainScrollWrapper').scrollTop = 99999999
                })
            }
            return _item
        },
        scroll(e) {
            this.$emit('scroll', e)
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

.questionLefts {
    height: 100%;

    .elTabs {
        /deep/ .el-tabs__header {
            height: 50px;
            padding: 0 30px;
            line-height: 50px;

            .el-tabs__nav-wrap::after {
                height: 0;
            }

            .el-tabs__nav {
                width: 100%;

                .el-tabs__item {
                    width: 50%;
                    text-align: center;
                }
            }
        }

        /deep/ .el-tabs__content {
            overflow-y: auto;
            max-height: 600px;
        }

        .questionItem {
            width: calc(100% - 30px);
            padding: 10px 0;
            margin: 10px auto 0;
            border: 1px solid #dcdfe6;
            cursor: pointer;
            &:nth-child(1) {
                margin: 0 auto;
            }

            img {
                display: inline-block;
                width: 10px;
                margin: 0 10px;
                vertical-align: middle;
            }

            span {
                display: inline-block;
                font-size: 14px;
                vertical-align: middle;
            }
        }

        .questionUl {
            li {
                p {
                    position: relative;
                    padding: 5px 10px 5px 30px;
                    margin-top: 10px;
                    overflow: hidden;
                    font-size: 14px;
                    text-overflow: ellipsis;
                    word-break: break-all;
                    white-space: nowrap;
                    list-style: none;
                }

                &:nth-child(1) {
                    margin-top: 0;
                }

                &.active::after {
                    position: absolute;
                    top: 50%;
                    left: 15px;
                    width: 10px;
                    height: 10px;
                    background-image: url('../../../assets/images/tree.png');
                    background-position: center;
                    background-size: 100% 100%;
                    content: '';
                    transform: translateY(-50%);
                }
            }
        }
    }
}
</style>
