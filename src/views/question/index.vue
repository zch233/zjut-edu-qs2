<template>
    <div class="question" v-loading="isLoading">
        <div class="card search-form">
            <DataForm v-bind="form" />
            <el-button size="small" type="primary" style="margin-left: auto" @click="search">搜索</el-button>
            <el-button size="small" type="primary" @click="$router.push({ name: 'question.create' })">新建问卷</el-button>
        </div>
        <DataTable v-bind="table" class="data-table" ref="dataTable">
            <template v-slot:statistics="{ row }">
                <Link type="primary" @click="openResultDialog(row)">查看统计</Link>
            </template>
            <template v-slot:operation="{ row }">
                <div>
                    <Link type="primary" @click="edit(row)" style="margin-right: 8px">编辑</Link>
                    <Link type="primary" @click="preview(row)" style="margin-right: 8px">预览</Link>
                    <!-- <Link type="primary" @click="fillIn(row)" style="margin-right: 8px">填报(test)</Link>
                    <Link type="primary" @click="fillInByL(row)" style="margin-right: 8px">量表填报(test)</Link>
                    <Link type="primary" @click="fillIn3(row)" style="margin-right: 8px">萧山填报(test)</Link> -->
                    <Link type="primary" @click="remove(row)" v-loading.fullscreen.lock="fullscreenLoading">删除</Link>
                </div>
            </template>
        </DataTable>
        <el-dialog
            title="填报结果"
            :visible.sync="resultDialogVisible"
            width="50%"
            height="100%"
            custom-class="preview-modal"
            append-to-body
        >
            <Result v-if="resultDialogVisible" :code="resultRow.code" />
        </el-dialog>
    </div>
</template>

<script>
import DataTable from '@/components/DataTable'
import DataForm from '@/components/DataForm'
import { Link } from 'gupo-components'
import { questionTable, questionSearchForm } from './store'
import { find, remove } from './service'
import _ from 'lodash'
import Result from './result.vue'
export default {
    components: {
        DataTable,
        DataForm,
        Link,
        Option,
        Result,
    },
    data() {
        return {
            table: {
                runner: [
                    find,
                    {
                        // system: 'test',
                        // type: 'default',
                    },
                    (data) => {
                    return {data: data.rows || data, ...data}
                    },
                ],
                ...questionTable,
            },
            form: questionSearchForm,
            resultDialogVisible: false,
            resultRow: {
                code: 0,
            },
            fullscreenLoading: false,
            isLoading: true,
        }
    },
    mounted() {
        this.search()
    },
    methods: {
        preview(row) {
            this.$router.push({ name: 'question.preview', query: { code: row.code } })
        },
        // Use a web service
        search() {
            this.refresh(this.form.data)
            this.isLoading = false
        },
        refresh(variables) {
            this.$refs.dataTable.refresh(variables)
        },
        edit(row) {
            console.log(this.$router.getRoutes());
            this.$router.push({ name: 'question.create', query: { code: row.code } })
        },
        /** 打开填报 */
        fillIn(row) {
            if (process.env.NODE_ENV === 'staging') {
                window.open(`/bmo-questionnaire-pc-uat/#/question/fill-in?code=${row.code}`)
            } else {
                window.open(`/#/question/fill-in?code=${row.code}`)
            }
        },
        fillInByL(row) {
            if (process.env.NODE_ENV === 'staging') {
                window.open(`/bmo-questionnaire-pc-uat/#/question/fill-in-by-l?code=${row.code}`)
            } else {
                window.open(`/#/question/fill-in-by-l?code=${row.code}`)
            }
        },
        fillIn3(row) {
            if (process.env.NODE_ENV === 'staging') {
                window.open(`/bmo-questionnaire-pc-uat/#/xs/fillIn?code=${row.code}`)
            } else {
                window.open(`/#/xs/fillIn?code=${row.code}`)
            }
        },
        remove(row) {
            this.fullscreenLoading = true
            remove({
                code: row.code,
            }).then((res) => {
                this.fullscreenLoading = false
                if (res.code == '200') {
                    this.$message.success('删除成功')
                    this.refresh()
                }
            })
        },
        openResultDialog(row) {
            this.resultRow = row
            this.resultDialogVisible = true
        },
    },
}
</script>

<style lang="less" scoped>
.card {
    padding: 16px;
    margin: 16px;
    background: white;
}

.search-form {
    display: flex;
}

::v-deep .preview-modal {
    // width: calc(100% - 30%) !important;
    // height: calc(100% - 32px);
    margin: 16px auto !important;
    overflow-y: auto;

    .el-dialog__body {
        height: calc(100% - 124px);
        padding: 8px 20px;
    }
}
</style>
