import _ from 'lodash'
import { isVNode } from '../utils/vdom'
import { Input } from 'gupo-components'
function flattenObject(obj) {
    return Object.keys(obj).reduce((acc, key) => {
        return acc.concat(obj[key])
    }, [])
}
function patchSlot(vnode, vm) {
    if (vnode.context) {
        vnode.context = vm._self
    }
    if (vnode.fnContext) {
        vnode.fnContext = vm._self
    }
    return vnode
}
export default {
    name: 'BaseEnter',
    componentName: 'BaseEnter',
    props: {
        use: {
            type: String | Object,
            required: true,
            default: false,
        },
        value: {
            default: false,
        },
    },
    methods: {
        toComponent(name) {
            if (!this.$baseComponents || !this.$baseComponents[name]) {
                throw new Error('当前组件名未注册，请注册到')
            }
            return this.$baseComponents[name]
        },
    },
    render(h) {
        return isVNode(this.use)
            ? this.use
            : h(
                  this.toComponent(this.use),
                  {
                      props: {
                          ...this.$props,
                          ...this.$attrs,
                      },
                      on: this.$listeners,
                      scopedSlots: this.$scopedSlots,
                  },
                  //   this.$attrs?.options?.render(h)
                  flattenObject(this.$slots).map((slot) => patchSlot(slot, this))
              )
    },
}
