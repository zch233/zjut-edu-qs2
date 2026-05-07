import { Table, Pagination } from 'gupo-components'
import _ from 'lodash'
import './index.less'
export const props = {
    hasPagination: {
        type: Boolean,
        default: true,
    },
    columns: {
        type: Array,
        required: true,
    },
    idKey: {
        type: String,
    },
    pagination: {
        type: Object,
    },
}
export default {
    name: 'DataTable',
    componentName: 'DataTable',
    components: {
        Table,
        Pagination,
    },
    props: {
        data: {
            type: Array,
            default: () => [],
        },
        loading: {
            type: Boolean,
        },
        ...props,
    },
    render() {
        return (
            <div class="data-table" v-loading={this.loading}>
                <Table
                    ref="table"
                    {...{
                        props: {
                            data: this.data,
                        },
                        on: {
                            ...this.$listeners,
                        },
                    }}
                >
                    {this.columns.map((item) => (
                        <ElTableColumn
                            {...{
                                props: item,
                                scopedSlots: {
                                    default: this.$scopedSlots[item.prop],
                                },
                            }}
                        />
                    ))}
                </Table>
                {this.hasPagination && (
                    <div class="data-pagination">
                        <ElPagination
                            class="pagination"
                            ref="pagination"
                            {...{
                                props: {
                                    ...this.pagination,
                                },
                                on: {
                                    ...this.$listeners,
                                },
                            }}
                        ></ElPagination>
                    </div>
                )}
            </div>
        )
    },
}
