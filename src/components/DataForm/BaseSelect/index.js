import { Select, Option } from 'gupo-components'
export default {
    name: 'BaseSelect',
    model: {
        prop: 'value',
        event: 'input',
    },
    components: {
        Select,
        Option,
    },
    props: {
        ...Select.props,
        options: {
            type: Array,
        },
    },
    render() {
        return (
            <Select {...{ props: this.$props, on: this.$listeners }}>
                {this.options && this.options.map((item) => <Option {...{ props: item }} />)}
            </Select>
        )
    },
}
