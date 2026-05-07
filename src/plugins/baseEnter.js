import { Input, Cascader, DatePicker, RadioGroup, Radio, CheckboxGroup, Checkbox } from 'gupo-components'
import BaseSelect from '@/components/DataForm/BaseSelect'
// import BaseRadio from "@/components/molecules/BaseRadio";
const Label = ({ props: { value } }) => <span>{value} </span>
const HtmlText = ({ props: { value } }) => <div domPropsInnerHTML={value} />
export const components = {
    input: Input,
    cascader: Cascader,
    label: Label,
    html: HtmlText,
    'date-picker': DatePicker,
    select: BaseSelect,
    option: Option,
    checkbox: Checkbox,
    'checkbox-group': CheckboxGroup,
    'radio-group': RadioGroup,
    radio: Radio,
}
const BaseEnterProvider = {}
function install(Vue) {
    Vue.prototype.$baseComponents = components
}
BaseEnterProvider.install = install
export default BaseEnterProvider
