import { Dialog, Button } from 'gupo-components'
import _ from 'lodash'
import './index.less'
const QuestionLogicItem = {
    name: 'QuestionLogicItem',
    props: {
        item: {
            type: Object,
        },
        questions: {
            type: Array,
        },
        operations: {
            type: Array,
        },
        atoOperationMap: {
            type: Map,
        },
    },
    render() {
        // debugger
        console.log('questions',this.questions)
        return (
            <div class="question-logic-item">
                <div class="mae">
                    <span class="left">如果</span>
                    <el-select size="small" default-first-option vModel={this.item.maeSelect}>
                        <el-option label={this.item.title} value={this.item.uuid} />
                    </el-select>
                    <el-select size="small" vModel={this.item.maeOperation}>
                        {this.operations && this.operations.map((opeartion, index) => (
                            <el-option
                                key={index}
                                {...{
                                    props: opeartion,
                                }}
                            />
                        ))}
                    </el-select>
                    <el-select size="small" vModel={this.item.maeOption}>
                        {this.item.options && this.item.options.map((option, index) => (
                            <el-option
                                key={index}
                                {...{
                                    props: {
                                        value: option.uuid,
                                        label: option.text,
                                    },
                                }}
                            />
                        ))}
                    </el-select>
                    <i class="el-icon-circle-plus-outline" onClick={() => this.$emit('create')}></i>
                    <i class="el-icon-remove-outline" onClick={() => this.$emit('remove')}></i>
                </div>
                <div class="ato">
                    <span class="left">则</span>
                    <el-select size="small" vModel={this.item.atoOperation}>
                        {this.operations && this.operations
                            .filter((item) => item.label != '选中')
                            .map((opeartion, index) => (
                                <el-option
                                    key={index}
                                    {...{
                                        props: opeartion,
                                    }}
                                />
                            ))}
                    </el-select>
                    <el-select size="small" vModel={this.item.atoOption}>
                        {this.questions && this.questions.map((question, index) => (
                            <el-option
                                key={index}
                                {...{
                                    props: {
                                        value: question.uuid,
                                        label: question.title,
                                    },
                                }}
                            />
                        ))}
                    </el-select>
                    <span>{this.atoOperationMap && this.atoOperationMap.get(this.item.atoOperation)}</span>
                </div>
            </div>
        )
    },
}
export default {
    name: 'QuestionLogic',
    components: {
        Button,
    },
    props: {
        store: {
            type: Object,
        },
        selectIndex: {
            type: Number,
        },
    },
    methods: {
        create() {
            this.$nextTick(() => {
                this.store.logics.addLogic()
            })
        },
        remove(index) {
            this.store.logics.removeLogic(index)
        },
        submit() {
            this.store.logics.submitLogic()
            this.$message.success('提交成功')
            this.$emit('close')
        },
    },
    render() {
        return (
            <div>
                {this.store.logics.currentCondition.map((item, index) => (
                    <QuestionLogicItem
                        item={item}
                        questions={this.store.logics.questions}
                        onCreate={() => this.create()}
                        onRemove={() => this.remove(index)}
                        operations={this.store.logics.operations}
                        atoOperationMap={this.store.logics.atoOperationMap}
                    />
                ))}
                <div
                    style={{
                        display: 'flex',
                        paddingTop: '16px',
                        justifyContent: 'center',
                    }}
                >
                    <Button size="small" onClick={() => this.$emit('close')}>
                        取消
                    </Button>
                    <Button size="small" type="primary" onClick={() => this.submit()}>
                        确定
                    </Button>
                </div>
            </div>
        )
    },
}
export const QuestionLogicDialog = {
    props: {
        visible: {
            type: Boolean,
        },
    },
    components: {
        Dialog,
    },
    methods: {
        handleClose() {},
    },
    render() {
        return (
            <Dialog
                title="逻辑设置"
                destroy-on-close
                custom-class="question-logic-dialog"
                class="question-logic-dialog"
                visible={this.visible}
                {...{
                    on: this.$listeners,
                }}
            >
                {this.$scopedSlots.default && this.$scopedSlots.default()}
            </Dialog>
        )
    },
}
