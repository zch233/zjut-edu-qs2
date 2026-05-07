<template>
    <div class="optionSelect">
        <gupo-checkbox-group :value="checkList" @input="handleChange">
            <gupo-checkbox :class="item.text.length >= 15 ? 'row' : 'inline'" v-for="item in options" :label="item.uuid" :key="item.uuid">
                <span v-if="item.text">{{item.text}}</span>
                <span class="descpt" v-if="item.descpt">{{ item.descpt }}</span>
                <gupo-avatar v-if="item.img" shape="square" :size="100" fit="cover" :src="item.img" />
                <div class="additional" v-if="checkList.includes(item.uuid) && Number(item.is_append_textarea)" @click.stop>
                    <el-input-number v-if="item.custom_setting && item.custom_setting.validate === 'number'" size="small" v-model="item.input_value" @change="handleInput($event,item)"></el-input-number>
                    <gupo-input v-else v-model="item.input_value" @change="handleInput($event,item)" placeholder="请输入内容" />
                    <div class="unit_text" v-if="item.custom_setting && item.custom_setting.unit">
                        {{ item.custom_setting.unit }}
                    </div>
                </div>
            </gupo-checkbox>
        </gupo-checkbox-group>
    </div>
</template>

<script>
export default {
    name: 'OptionSelect',
    props: {
        options: {
            type: Array,
            required: true,
        }
    },
    data() {
        return {
            checkList: [],
        }
    },
    methods: {
        handleChange(val) {
            this.checkList = val
            this.$emit('change', val?.length ? this.options.filter(v => val.includes(v.uuid)) : undefined)
        },
        handleInput(val, options) {
            this.input = val
            this.$emit('change', this.options.filter(v => this.checkList.includes(v.uuid)).map(v => {
                if (v.uuid === options.uuid) {
                    v.input_value = val
                }
                return v
            }))
        }
    }
}
</script>

<style scoped lang="less">

.additional {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    margin-top: 6px;
    /deep/.el-input-number--small .el-input-number__decrease, /deep/.el-input-number--small .el-input-number__increase {
        display: none;
    }
    /deep/.el-input-number .el-input__inner {
        text-align: left;
        height: 40px;
        line-height: 40px;
        outline: 0;
        padding: 0 15px
    }
}
.descpt {
    margin-bottom: 10px;
}
/deep/.el-checkbox {
    margin-bottom: 8px;
    &.row {
        display: block;
    }
    &.inline {
        min-width: 180px;
    }
    .el-checkbox__label {
        display: flex;
        flex-direction: column;
        margin-top: -18px;
        padding-left: 24px;
        color:#1C1C1C;
        font-weight: normal;
        width: 100%;
        .el-avatar--square {
            margin-top: 2px
        }
        .el-input {
            display: flex;
            input {
                flex: 1;
                width: 0;
            }
        }
        .unit_text {
            padding: 0 10px;
            font-size: 14px;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
        }
    }

}
</style>
