import { isObject, pick, omit } from 'lodash'
export default {
    name: 'QuestionBaseEnter',
    props: {
        use: {
            type: String | Object,
            required: true,
            default: false,
        },
    },
    inheritAttrs: false,
    data() {
        return {
            props: undefined,
            attrs: undefined,
        }
    },
    methods: {
        checkPropsAndAttrs() {
            const property = this.$attrs
            this.component = this.getComponent()
            if (this.component.props) {
                if (Array.isArray(this.component.props)) {
                    this.props = pick(property, this.component.props)
                    this.attrs = omit(property, [...this.component.props, 'children'])
                } else {
                    this.props = pick(property, Object.keys(this.component.props))
                    this.attrs = omit(property, [...Object.keys(this.component?.props), 'children'])
                }
            }
        },
        getComponent() {
            if (isObject(this.use)) {
                return this.use
            } else {
                if (this.$baseComponents && this.$baseComponents[this.use]) {
                    return this.$baseComponents[this.use]
                } else {
                    return this.use
                }
            }
        },
        renderComponent(h) {
            return h(this.getComponent(), {
                props: {
                    ...this.props,
                },
                attrs: {
                    ...this.attrs,
                },
                on: {
                    ...this.$listeners,
                },
                ref: 'parent',
                scopedSlots: this.$scopedSlots,
            })
        },
        renderChildrenComponent(use, item, index, h) {
            return h(
                this.$baseComponents[use],
                {
                    props: item,
                    key: index + new Date(),
                },
                item.label
            )
        },
    },
    render(h) {
        return this.renderComponent(h)
    },
}
