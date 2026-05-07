export default {
    name: 'Inline',
    props: {
        direction: {
            type: String,
            validator: (v) =>
                ['column', 'column-reverse', 'inherit', 'initial', 'revert', 'row', 'row-reverse', 'unset'].indexOf(v) !== -1,
        },
    },
    inheritAttrs: false,
    computed: {
        style() {
            const ret = {}
            if (this.gutter) {
                ret.marginLeft = `-${this.gutter / 2}px`
                ret.marginRight = ret.marginLeft
            }

            return ret
        }, 
    },
    render() {
      //  debugger
        return (
            <div
                class="inline"
                style={{
                    display: 'flex',
                    flexWrap: this.wrap,
                    flexDirection: this.direction,
                }}
            >
                {Array.apply(null, { length: this.$slots.default.length }).map((item, index) => (
                    <div
                        key={index}
                        style={{
                            marginRight: `${this.gutter}px`,
                            marginLeft: `${this.gutter}px`,
                        }}
                    >
                        {(this.$scopedSlots.default()[index]) || 'Col'}
                    </div>
                ))}
            </div>
        )
    },
}
