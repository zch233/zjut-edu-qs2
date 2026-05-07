<template>
    <div class="optionTextarea">
        <span class="descpt" v-if="question.descpt">{{ question.descpt }}</span>
        <gupo-input
            type="textarea"
            :rows="4"
            placeholder="请输入内容"
            :value="textarea || question.input_value"
            @input="handleChange"
        >
        </gupo-input>
    </div>
</template>

<script>
export default {
    name: 'OptionTextarea',
    props: {
        question: {
            type: Object,
            required: true,
        }
    },
    data() {
        return {
            textarea: '',
        }
    },
    methods: {
        handleChange(val) {
            this.textarea = val
            this.$emit('change', val)
        }
    }
}
</script>

<style scoped lang="less">
.optionTextarea{
margin-bottom: 8px;
    .descpt {
        margin-bottom: 10px;
    }
}
</style>
