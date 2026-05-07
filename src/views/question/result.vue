<template>
    <div>
        <!-- <div class="card search-form">
            <DataForm v-bind="form" />
            <el-button size="small" type="primary" @click="search">搜索</el-button>
        </div> -->
        <DataTable v-bind="table" class="data-table" ref="dataTable">
            <template v-slot:title="{ row }"> {{ row.title }} </template>
            <template v-slot:operation="{ row }">
                <div>
                    <Link type="primary" @click="openFillInDialog(row)">查看</Link>
                </div>
            </template>
        </DataTable>
        <el-dialog
            :visible.sync="fillInDialogVisible"
            modal-append-to-body
            append-to-body
            custom-class="result-modal"
            :before-close="
                (done) => {
                    done()
                }
            "
        >
            <div v-if="store">
                <div class="statistics cf">
                    <div style="display: flex; justify-content: space-between; width: 100%; padding: 16px 32px">
                        <div>
                            <span>序号</span>: <span>{{ result.id }}</span>
                        </div>
                        <div>
                            <span>填写时间</span>: <span>{{ result.created_at }}</span>
                        </div>
                    </div>
                    <el-divider></el-divider>
                </div>
                <Main :store="store" :setHeight="false" :disabled="true" />
            </div>
            <div v-else v-loading="isLoading" style="display: flex; justify-content: center; align-items: center; height: 100%"
                >加载中
            </div>
        </el-dialog>
    </div>
</template>

<script>
import DataTable from '@/components/DataTable'
// import DataForm from '@/components/DataForm'
import { Link } from 'gupo-components'
// import { questionSearchForm } from './store'
import { findResult } from './service'
import QuestionStore from './store'
import * as service from './service'
import Main from './layout/QuestionMain.vue'
import _ from 'lodash'
const table = {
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
            prop: 'created_at',
            label: '填报时间',
            'show-overflow-tooltip': true,
        },
        {
            prop: 'operation',
            label: '操作',
            align: 'center',
        },
    ],
}

export default {
    props: ['code'],
    components: {
        DataTable,
        // DataForm,
        Link,
        Option,
        Main,
    },
    data() {
        return {
            table: {
                runner: [
                    findResult,
                    {
                        code: 'ba8deef2-2798-4351-b97c-877a6c3334fe',
                    },
                    function (data) {
                        return {
                            ...data,
                            data: data.data.map((item) => {
                                return {
                                    ...item,
                                    title: data.wenjuan.title,
                                }
                            }),
                        }
                    },
                ],
                ...table,
            },
            // form: _.cloneDeep(questionSearchForm),
            store: null,
            result: null,
            isLoading: false,
            fillInDialogVisible: false,
        }
    },
    created() {
        if (this.code || this.$route.query.code) {
            this.table.runner[1].code = this.code || this.$route.query.code
        } else {
            this.table.runner[1].code = 'ba8deef2-2798-4351-b97c-877a6c3334fe'
        }
    },
    methods: {
        search() {
            this.refresh(this.form.data)
        },
        refresh(variables) {
            this.$refs.dataTable.refresh(variables)
        },
        /** 打开填报对话框 */
        openFillInDialog(row) {
            this.result = row
            this.store = null
            this.fillInDialogVisible = true
            // debugger
            service
                .showResult({
                    result_id: row.id,
                })
                .then((res) => {
                    if (res.code == '200') {
                        this.store = new QuestionStore(
                            {
                                ...res.data.wenjuan,
                                questions: res.data.result,
                            },
                            true
                        )
                        this.isLoading = false
                    }
                })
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

::v-deep .result-modal {
    // width: calc(100% - 30%) !important;
    min-height: 400px;
    margin: 16px auto !important;
    overflow-y: auto;

    .el-dialog__body {
        height: calc(100% - 124px);
        padding: 8px 20px;

        .questionMins {
            ::v-deep .el-form {
                height: 100%;
            }
            // padding: 0 8px;
            .questionItem {
                margin-bottom: 0;
            }
        }
    }
}

.el-divider--horizontal {
    margin: 8px 0;
}
</style>
