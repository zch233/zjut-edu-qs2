import _ from 'lodash'
import Choice from './components/problemsComponents/Choice.vue'
import TimeSelect from './components/problemsComponents/TimeSelect.vue'
import DateSelect from './components/problemsComponents/DateSelect.vue'
import Upload from './components/problemsComponents/upload.vue'
import Completion from './components/problemsComponents/Completion.vue'
import Answer from './components/problemsComponents/Answer.vue'
import Stack from './Stack'
function guid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = (Math.random() * 16) | 0,
            v = c == 'x' ? r : (r & 0x3) | 0x8
        return v.toString(16)
    })
}
export const testData = {
    system: 'jiayi', // 系统代码
    title: '问卷标题', // 问卷名称
    descpt: '问卷描述',
    type: 'default', // 问卷类型
    questions: [
        {
            id: 1,
            type: 'radio', // 单选题
            title: '单选题测试',
            descpt: '测试描述',
            input_value: '',
            is_required: 1, // 是否必答
            options: [
                {
                    type: 'text', // 文字选项
                    text: '选项1',
                    img: '',
                    descpt: '选项说明',
                    score: '', // 分值
                    // is_exclusive: 0, // 是否排他
                    input_value: '',
                    select_value: '',
                    is_append_textarea: 0, // 是否追加文本域
                    is_append_select: 0, // 是否追加文本域
                },
                {
                    type: 'text_img', // 文字+图片选项
                    text: '选项B',
                    img: 'http://xx.com/img/bdlogo.png',
                    descpt: '选项说明',
                    score: '', // 分值
                    is_exclusive: 0, // 是否排他
                    input_value: '',
                    select_value: '',
                    is_append_textarea: 0, // 是否追加文本域
                    is_append_select: 0, // 是否追加文本域
                },
                {
                    type: 'img', // 图片选项
                    text: '',
                    img: 'http://xx.com/img/bdlogo.png',
                    descpt: '选项说明',
                    score: '', // 分值
                    is_exclusive: 0, // 是否排他
                    input_value: '',
                    select_value: '',
                    is_append_textarea: 0, // 是否追加文本域
                    is_append_select: 0, // 是否追加文本域
                },
            ],
        },
        {
            id: 2,
            type: 'checkbox', // 多选题
            title: '多选题测试',
            descpt: '测试描述',
            is_required: 1,
            options: [
                {
                    type: 'text',
                    text: '选项1',
                    img: '',
                    descpt: '选项说明',
                    score: '', // 分值
                    is_exclusive: 0, // 是否排他
                    input_value: '',
                    select_value: '',
                    is_append_textarea: 0, // 是否追加文本域
                    is_append_select: 0, // 是否追加文本域
                },
                {
                    type: 'text_img',
                    text: '选项B',
                    img: 'http://xx.com/img/bdlogo.png',
                    descpt: '选项说明',
                    score: '', // 分值
                    is_exclusive: 0, // 是否排他
                    input_value: '',
                    select_value: '',
                    is_append_textarea: 0, // 是否追加文本域
                    is_append_select: 0, // 是否追加文本域
                },
                {
                    type: 'img',
                    text: '',
                    img: 'http://xx.com/img/bdlogo.png',
                    descpt: '选项说明',
                    score: '', // 分值
                    is_exclusive: 0, // 是否排他
                    input_value: '',
                    select_value: '',
                    is_append_textarea: 0, // 是否追加文本域
                    is_append_select: 0, // 是否追加文本域
                },
            ],
        },
        {
            id: 3,
            type: 'textarea', // 填空题
            title: '填空题测试',
            descpt: '测试描述',
            is_required: 1,
            options: [],
        },
    ],
}
const Select = {
    src: require('@/assets/images/circle.png'),
    name: '选择题',
    title: '请选择一个选项',
    options: [
        {
            type: 'text', // 文字选项
            text: '选项1',
            img: '',
            descpt: '',
            score: '', // 分值
            // is_exclusive: 0, // 是否排他
            is_append_textarea: 0, // 是否追加文本域
            is_append_select: 0, // 是否追加文本域
            // custom_setting: {} // 追加文本自定义设置
        },
    ],
    logics: [{}],
    type: 'radio',
    desc: false,
    // descpt: '请输入题干说明',
    optionsType: 'select',
    score: -1,
    input_value: '',
    select_value: '',
    is_required: 1,
    types: [
        {
            value: 'radio',
            label: '单选题',
        },
        {
            value: 'checkbox',
            label: '多选题',
        },
    ],
}
const tab = {
    src: require('@/assets/images/paging.png'),
    name: '分页栏',
    title: '请输入分页标题',
    options: [],
    logics: [{}],
    type: 'tab',
    desc: false,
    // descpt: '请输入题干说明',
    optionsType: 'tab',
    score: -1,
    input_value: '',
    select_value: '',
    is_required: 0,
    types: [],
}

const date = {
    src: require('@/assets/images/date.png'),
    name: '日期选择',
    title: '请选择日期',
    options: [],
    logics: [{}],
    type: 'date',
    desc: false,
    // descpt: '请输入题干说明',
    optionsType: 'date',
    score: -1,
    input_value: '',
    select_value: '',
    is_required: 1,
    types: [
        {
            value: 'date',
            label: '日期选择',
        },
    ],
}

const dateTime = {
    src: require('@/assets/images/date.png'),
    name: '时间选择',
    title: '请选择时间',
    options: [],
    logics: [{}],
    type: 'dateTime',
    desc: false,
    // descpt: '请输入题干说明',
    optionsType: 'dateTime',
    score: -1,
    input_value: '',
    select_value: '',
    is_required: 1,
    types: [
        {
            value: 'dateTime',
            label: '时间选择',
        },
    ],
}

const image = {
    src: require('@/assets/images/date.png'),
    name: '图片上传',
    title: '请上传图片',
    options: [],
    logics: [{}],
    type: 'photo_img',
    desc: false,
    // descpt: '请输入题干说明',
    optionsType: 'photo_img',
    score: -1,
    input_value: '',
    select_value: '',
    is_required: 1,
    types: [
        {
            value: 'photo_img',
            label: '图片上传',
        },
    ],
}

export const groupType = new Map([
    ['select', Choice],
    ['textarea', Completion],
    ['default', Answer],
    ['date', DateSelect],
    ['dateTime', TimeSelect],
    ['photo_img', Upload]
])
/** 左侧的题型选项 */
export const optionsStore = new Map([
    ['radio', Select],
    ['checkbox', Select],
    [
        'textarea',
        {
            options: [],
            src: require('@/assets/images/completion.png'),
            name: '填空题',
            title: '请填写本项内容',
            type: 'textarea',
            data: [],
            is_required: 0,
            desc: false,
            logics: [{}],
            // descpt: '请输入题干说明',
            optionsType: 'textarea',
            input_value: '',
            select_value: '',
            types: [
                {
                    value: 'textarea',
                    label: '填空题',
                },
            ],
        },
    ],
    [
        'default',
        {
            options: [],
            src: require('@/assets/images/completion.png'),
            name: '默认答题',
            title: '请填写本项内容',
            type: 'default',
            data: [],
            isHide: true,
            is_required: 0,
            desc: false,
            logics: [{}],
            // descpt: '请输入题干说明',
            optionsType: 'default',
            input_value: '',
            select_value: '',
            types: [
                {
                    value: 'default',
                    label: '填空题',
                },
            ],
        },
    ],
    ['tab',tab],
    ['date', date],
    ['dateTime', dateTime],
    ['photo_img', image]
])
export class QuestionLogicStore {
    questions = []
    currentCondition = []
    conditions = []
    operations = [
        { value: 'select', label: '选中' },
        { value: 'to', label: '跳转' },
        { value: 'next', label: '显示' },
    ]
    atoOperationMap = new Map([
        ['to', ',否则正常进入下一题'],
        ['next', ',否则不显示'],
        ['', ''],
    ])
    constructor(options) {
        for (let option in options) {
            if (options.hasOwnProperty(option)) {
                this[option] = options[option]
            }
        }
    }
    setQuestions(questions, selectedIndex) {
        // debugger
        // this.questions = questions.slice(selectedIndex)
        this.questions = _.cloneDeep(questions)
        this.questions.splice(selectedIndex, 1)
    }
    addLogic() {
        this.currentCondition.push(new QuestionLogicNode(this.question))
    }
    removeLogic(index) {
        this.currentCondition.splice(index, 1)
    }
    validateLogic() {}
    submitLogic() {
        let clearConditions = this.conditions.filter((item) => this.question.uuid !== item.maeSelect)
        this.conditions = _.unionWith(
            clearConditions,
            this.currentCondition.map((item) =>
                _.pick(item, ['maeSelect', 'maeOperation', 'maeOption', 'atoOperation', 'atoOption'])
            ),
            _.isEqual
        )
    }
    getNext(question, questions, store) {
        this.currentCondition = this.conditions.filter((item) => question.uuid === item.maeSelect)
        for (let i = 0; i < this.currentCondition.length; i++) {
            switch (question.type) {
                case 'textarea':
                    break
                case 'radio':
                    // debugger
                    if (this.currentCondition[i].atoOperation === 'next') {
                        if (question.input_value.uuid !== this.currentCondition[i].maeOption) {
                            let index = _.findIndex(questions, ['uuid', this.currentCondition[i].atoOption])
                            store.sortList[index] = false
                        } else {
                            let index = _.findIndex(questions, ['uuid', this.currentCondition[i].atoOption])
                            store.sortList[index] = true
                        }
                    } else if (this.currentCondition[i].atoOperation === '跳转') {
                        if ((question.input_value.uuid = this.currentCondition[i].maeOption)) {
                            return _.findIndex(questions, ['uuid', this.currentCondition[i].atoOption])
                        }
                    }
                    break
                case 'checkbox':
                    if (this.currentCondition[i].atoOperation === 'next') {
                        // debugger
                        if (!question.input_value.map((item) => item.uuid).includes(this.currentCondition[i].maeOption)) {
                            let index = _.findIndex(questions, ['uuid', this.currentCondition[i].atoOption])
                            store.sortList[index] = false
                        } else {
                            let index = _.findIndex(questions, ['uuid', this.currentCondition[i].atoOption])
                            store.sortList[index] = true
                        }
                    } else if (this.currentCondition[i].atoOperation === 'to') {
                        if (question.input_value.map((item) => item.uuid).includes(this.currentCondition[i].maeOption)) {
                            return _.findIndex(questions, ['uuid', this.currentCondition[i].atoOption])
                        }
                    }
                    break
            }
        }
        let nextIndex = 1
        while (!store.sortList[store.sort + nextIndex]) {
            nextIndex++
        }
        return store.sort + nextIndex
        // debugger
    }
    refreshConditions(questions, selectedIndex) {
        // debugger
        this.question = questions[selectedIndex]
        this.currentCondition = this.conditions
            .filter((item) => this.question.uuid === item.maeSelect)
            .map((item) => {
                return {
                    ...this.question,
                    ...item,
                }
            })
        if (!this.currentCondition.length) {
            this.currentCondition.push(new QuestionLogicNode(this.question))
        }
    }
}
export class QuestionLogicNode {
    constructor(options) {
        /** 前置题目项 */
        this.maeSelect = ''
        /** 前置操作 */
        this.maeOperation = ''
        /** 前置项目子项 */
        this.maeOption = ''
        /** 后置操作 */
        this.atoOperation = ''
        /** 后置项目 */
        this.atoOption = ''
        for (let option in options) {
            if (options.hasOwnProperty(option)) {
                this[option] = options[option]
            }
        }
        /** 设置默认选中 */
        this.maeSelect = this.uuid
    }
}
export class QuestionNode {
    constructor(options) {
        /** 根据类型映射组件的字段 */
        this.type = options.type || 'default'
        let optionsType = optionsStore.get(this.type)
        for (let option in optionsType) {
            if (optionsType.hasOwnProperty(option)) {
                this[option] = optionsType[option]
            }
        }
        for (let option in options) {
            if (options.hasOwnProperty(option)) {
                this[option] = options[option]
            }
        }
        if (!this.logics) {
            this.logics = [new QuestionLogicNode({})]
        }
        if (!this.uuid) {
            this.uuid = guid()
        }
        // debugger
        this.desc = !!this.descpt
        if (this.options) {
            this.hasAnswerValue = this.options.some((item) => item.score)
            this.options = this.options.map((item) => new QuestionAnswer(item))
        }
    }
    copy() {
        const newQuestionNode = new QuestionNode(this)
        newQuestionNode.uuid = guid()
        return newQuestionNode
    }
}
let count = 0
export class QuestionAnswer {
    constructor(options) {
        this.id = count++
        this.custom_setting = {
            unit: '',
            validate: '',
            options: [''],
            selectType: '',
        }
        for (let option in options) {
            if (options.hasOwnProperty(option)) {
                this[option] = options[option]
            }
        }
        if (!this.uuid) {
            this.uuid = guid()
        }
        // this.desc = this.descpt ? 1 : 0
    }
}

export default class QuestionStore {
    constructor(options, preview, vm) {
        for (let option in options) {
            if (options.hasOwnProperty(option)) {
                this[option] = options[option]
            }
        }
        this.vm = vm
        /** 当前选中的题目项 */
        this.selected = {}
        this.selectedIndex = -1
        /** 左侧的题型选项 */
        // debugger
        this.options = _.uniqBy(
            Array.from(optionsStore).map((item) => item[1]),
            'type'
        ).filter((item) => !item.isHide)
        this.preview = preview || false
        this.questions = this.questions?.map((item) => new QuestionNode(item)) || []
        if (_.isString(this.logics) && this.logics) {
            this.logics = new QuestionLogicStore(JSON.parse(this.logics))
        } else {
            this.logics = new QuestionLogicStore(this.logics)
        }
        this.sort = 0
        this.sortList = this.questions.map(() => true)
        this.stack = new Stack()
        this.report = [{ min_score: '', max_score: '', result: '', descpt: '' }]
        // if(!this.evaluations || !this.evaluations.length){
        //     this.evaluations =  [{ min_score: '', max_score: '', result: '', descpt: '' }]
        // }
    }
    copy(index) {
        this.questions.splice(index + 1, 0, this.questions[index].copy())
    }
    setQuestionLogicStore() {
        this.logics.setQuestions(this.questions, this.selectedIndex)
        this.logics.refreshConditions(this.questions, this.selectedIndex)
    }
    next() {
        let sort = null
        if (this.sort < this.questions.length - 1) {
            const question = this.questions[this.sort]
            switch (question.type) {
                case 'textarea':
                    if (question.is_required === 1 && !question.input_value) {
                        this.vm.$message.error('此题为必填项')
                        return
                    }
                    sort = this.logics.getNext(question, this.questions, this)
                    break
                case 'radio':
                    if (question.is_required === 1 && !question.input_value) {
                        this.vm.$message.error('此题为必填项')
                        return
                    }
                    sort = this.logics.getNext(question, this.questions, this)
                    break
                case 'checkbox':
                    if (question.is_required === 1 && !question.input_value.length) {
                        this.vm.$message.error('此题为必填项')
                        return
                    }
                    sort = this.logics.getNext(question, this.questions, this)
                    break
            }
            this.stack.push(this.sort)
            this.sort = sort
        }
    }
    pre() {
        if (this.sort > 0) {
            this.sort = this.stack.pop()
        }
    }
    getAnswer() {
        return {
            code: this.code,
            questions: _.compact(
                this.questions.map((item) => {
                    switch (item.type) {
                        case 'textarea':
                            return {
                                ...item,
                                question_id: item.question_id,
                                options: [],
                                input_value: item.input_value,
                                select_value: item.select_value,
                            }
                        case 'radio':
                            if (item.options.length) {
                                return {
                                    ...item,
                                    question_id: item.question_id,
                                    options: item.input_value ? [_.pick(item.input_value, ['option_id', 'upload_img', 'input_value'])] : [],
                                    input_value: '',
                                    select_value: '',
                                }
                            }
                        case 'checkbox':
                            if (item.options.length) {
                                return {
                                    ...item,
                                    question_id: item.question_id,
                                    options:
                                        item.input_value && item.input_value.length
                                            ? item.input_value.map((option) => {
                                                  return _.pick(option, ['option_id', 'upload_img', 'input_value'])
                                              })
                                            : [],
                                    input_value: '',
                                    select_value: '',
                                }
                            }
                    }
                })
            ),
        }
    }
    toJson() {
        const json = _.clone(this)
        delete json.selected
        delete json.options
        delete json.vm
        delete json.logics.operations
        delete json.logics.atoOperationMap
        delete json.logics.currentCondition
        delete json.logics.questions
        delete json.logics.question
        // json.logics=JSON.stringify(json.logics)
        json.questions.forEach((element, index) => {
            element.sort = index
            delete element.types
            delete element.src
        })
        json.start_at = '2022-2-27'
        json.end_at = '2022-3-27'
        json.tags = [
            {
                code: 'org1',
                name: 'xxx',
                type: 'yy',
            },
            {
                code: 'org2',
                name: 'dd',
                type: 'gg',
            },
        ]
        return json
    }
}
export const questionSearchForm = {
    layout: {
        use: 'inline',
    },
    forms: [
        {
            label: '问卷名称',
            prop: 'title',
            use: 'input',
            size: 'small',
        },
        // {
        //     label: '问卷分类',
        //     prop: 'type',
        //     use: 'select',
        //     size: 'small',
        //     placeholder: '请选择',
        //     options: [
        //         {
        //             value: 'default',
        //             label: '默认',
        //         },
        //     ],
        // },
    ],
    data: {
        title: '',
        type: '',
    },
}
export const questionTable = {
    columns: [
        {
            prop: 'index',
            type: 'index',
            label: '序号',
            width: '100',
        },
        {
            prop: 'title',
            label: '问卷名称',
            'show-overflow-tooltip': true,
        },
        {
            prop: 'descpt',
            label: '问卷描述',
            'show-overflow-tooltip': true,
        },
        // {
        //     prop: 'type',
        //     label: '问卷分类',
        //     'show-overflow-tooltip': true,
        // },
        {
            prop: 'updated_at',
            label: '最近编辑时间',
        },
        {
            prop: 'statistics',
            label: '问卷统计',
        },
        {
            prop: 'operation',
            label: '操作',
            align: 'center',
            width: 250,
        },
    ],
}
