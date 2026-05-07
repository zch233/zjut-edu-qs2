import { FormItem } from 'gupo-components'
import BaseEnter from '../BaseEnter'
import './index.less'
export default {
    name: 'BaseFormItem',
    componentName: 'BaseFormItem',
    components: {
        FormItem,
    },
    props: ['item', 'data'],
    render() {
        return (
            <FormItem
                {...{
                    props: {
                        ...this.$attrs,
                        ...this.item,
                    },
                    class: `base-form-item ${this.item?.formItemClass}`,
                }}
            >
                <BaseEnter
                    value={this.data[this.item.prop]}
                    {...{
                        props: {
                            use: this.item?.use || this.$attrs.use,
                        },
                        attrs: this.item || this.$attrs,
                        on: this.$listeners,
                    }}
                />
            </FormItem>
        )
    },
}
