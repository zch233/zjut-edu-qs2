import Thenable from '../Thenable'
import Table, { props } from './table'
const DataContainer = {
    props: {
        ...props,
        runner: {
            type: Array || Object,
            required: true,
        },
    },
    data: () => ({
        innerPagination: {
            layout: `total, sizes, prev, pager, next, jumper`,
            currentPage: 1,
            'page-sizes': [10, 15, 30, 100],
            pageSize: 10,
            background: false,
        },
    }),
    methods: {
        refresh(variables) {
            this.$nextTick(() => {
                this.$refs.thenable.result.refresh({
                    size: this.innerPagination.pageSize,
                    page: this.innerPagination.currentPage,
                    ...variables,
                })
            })
        },
        updateInnerPagination(name) {
            return {
                [`update:${name}`]: (p) => {
                    this.innerPagination[name] = p
                    this.refresh()
                },
            }
        },
    },
    render() {
        return (
            <Thenable
                ref="thenable"
                {...{
                    props: {
                        runner: this.runner,
                        immediate: false,
                    },
                    scopedSlots: {
                        default: ({ result }) => {
                            if (result.error) {
                                this.$message.error(result.error)
                            }
                            return (
                                <Table
                                    {...{
                                        scopedSlots: this.$scopedSlots,
                                        props: {
                                            ...this.$props,
                                            loading: result.loading,
                                            data: result.data?.data || [],
                                            pagination: _.merge(this.innerPagination, result.data?.meta) || this.innerPagination,
                                        },
                                        on: {
                                            ...this.updateInnerPagination('pageSize'),
                                            ...this.updateInnerPagination('currentPage'),
                                        },
                                    }}
                                />
                            )
                        },
                    },
                }}
            />
        )
    },
}
export default DataContainer
