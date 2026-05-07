import { Form, FormItem, Input, InputNumber } from 'gupo-components'
import Inline from './Layout/inline'
import RowGrid from './Layout/row-grid'
import BaseFormItem from './BaseFormItem'
export default {
    name: 'DataForm',
    componentName: 'DataForm',
    components: {
        Form,
        FormItem,
        Input,
        InputNumber,
        Inline,
        RowGrid,
        BaseFormItem,
    },
    props: {
        forms: {
            type: Array,
            required: true,
        },
        layout: {
            type: Object,
            required: false,
        },
        data: {
            type: Object,
            required: false,
        },
    },
    render(h) {
        return (
            <Form inline ref="form" class="data-form">
                {this.$scopedSlots.default
                    ? this.$scopedSlots.default
                    : h(
                          this.layout.use,
                          {
                              ...{
                                  props: this.layout,
                              },
                          },
                          this.forms.map((item) => (
                              <BaseFormItem
                                  {...{
                                      props: {
                                          item: item,
                                          data: this.data,
                                      },
                                      on: {
                                          ...this.$listeners,
                                          input: (val) => (this.data[item.prop] = val),
                                      },
                                  }}
                              />
                          ))
                      )}
            </Form>
        )
    },
}
