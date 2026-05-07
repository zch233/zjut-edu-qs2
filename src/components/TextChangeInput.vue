<template>
    <div :style="{ width: isEdit ? '100%' : null }">
        <div :style="{ width: isEdit ? '100%' : null }" :class="{ 'item-after': item.isEdit }">
            <!-- 选项类型为图片 -->
            <div v-if="item.type === 'img'">
                <ImageUploader :value="item.img" @input="handleImageInput" />
                <!-- <el-image style="width: 100px; height: 100px" :src="url" /> -->
            </div>
            <!-- 选项类型为文字 -->
            <div v-else-if="item.type === 'text'">
                <Input
                    v-if="isEdit"
                    ref="input"
                    size="small"
                    :autosize="{ minRows: 2, maxRows: 4}"
                    :maxlength="maxlength"
                    :type="isDesc ? 'textarea' : type"
                    @focus="$refs.input.select()"
                    v-bind:value="value"
                    v-on:input="onInput"
                />
                <div
                    v-else
                    ref="hiddenRef"
                    :class="{ hiddenDiv: isDesc, hidden: isDesc && isHidden }"
                    :style="{ '--empty-height': emptyHeight }"
                >
                    <span
                        v-if="isDesc && isButtonShow"
                        class="hiddenButton"
                        @click="isHidden = !isHidden"
                    >
                        {{ isHidden ? '展开' : '收起' }}
                    </span>
                    {{ value }}
                    <!-- {{ item.type }} -->
                </div>
            </div>
            <!-- 选项类型为图片+文字 -->
            <div v-else-if="item.type === 'text_img'">
                <gupo-input
                    v-if="isEdit"
                    ref="input"
                    size="small"
                    autosize
                    :maxlength="maxlength"
                    @focus="$refs.input.select()"
                    v-bind:value="value"
                    v-on:input="onInput"
                />
                <div v-else>
                    {{ value }}
                </div>
                <ImageUploader :value="item.img" @input="handleImageInput" />
            </div>
            <!-- 选项类型为图片上传 -->
            <div v-else>
                <div>请上传图片</div>
                <ImageUploader :value="item.img" @input="handleImageInput" />
            </div>
        </div>
    </div>
</template>

<script>
import ImageUploader from './ImageUploader.vue'
import { Input } from 'element-ui'
export default {
    components: {
        ImageUploader,
        Input
    },
    model: {
        prop: 'value',
        event: 'input',
    },
    props: {
        isEdit: {
            type: Boolean,
            default: true,
        },
        maxlength: String,
        type: String,
        value: String,
        item: {
            type: Object,
            default: () => {
                return {
                    type: 'text',
                    isEdit: false,
                }
            },
        },
        isDesc: {
            type: Boolean,
            default: false
        }
    },
    computed: {
    },
    watch: {
        isHidden() {
            console.dir(this.$refs.hiddenRef)
            console.log(this.$refs.hiddenRef);
            setTimeout(() => {
                console.log(this.$refs.hiddenRef.offsetHeight);
                this.emptyHeight = `${this.$refs.hiddenRef.offsetHeight}px`
            })
        },
        emptyHeight() {
            setTimeout(() => {
                console.log(this.$refs.hiddenRef.offsetHeight);
                this.emptyHeight = `${this.$refs.hiddenRef.offsetHeight}px`
            })
        }
    },
    mounted() {
        if (this.$refs.hiddenRef) {
            const scrollHeight = this.$refs.hiddenRef.scrollHeight
            const offsetHeight = this.$refs.hiddenRef.offsetHeight
            if (scrollHeight === offsetHeight) {
                this.isButtonShow = false
            }
        }
    },
    data() {
        return {
            isHidden: true,
            isButtonShow: true,
            emptyHeight: '',
            url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        }
    },
    methods: {
        onInput($event) {
            // this.$refs.input.$el.childNodes[1].style.width = `${this.$refs.input.$el.childNodes[1].scrollWidth}px`
            this.$emit('input', $event)
        },
        focus() {
            if (this.$refs.input) {
                this.$refs.input.focus()
            }
        },
        handleImageInput(url, key) {
            this.item.img = url
            this.item.img_key = key
        },
    },
}
</script>

<style lang="less" scoped>
.hiddenDiv {
    // padding-right: 48px;
    height: auto;
    position: relative;
    transition: all .3s;
    &:before {
        content: '';
        background-color: #fff;
        height: var(--empty-height);
        float: right;
        width: 48px;
        margin-bottom: -40px;
    }
}
.hiddenButton {
    padding: 0 10px;
    clear: both;
    float: right;
    color: #1989fa;
    // display: flex;
    // justify-content: center;
    // align-items: flex-end;
    // position: absolute;
    // right: 0;
    // bottom: 10px;
}
.hidden {
    // height: 80px;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    // -webkit-empty-height: -18px;
    overflow: hidden;
    padding: 10px;
    border-radius: 4px;
    color: #878791;
}

p.name {
    display: inline-block;
    height: 30px;
    line-height: 28px;
    vertical-align: middle;

    &:focus {
        outline: #fff;
    }
}

/deep/ .el-input--small {
    width: 100%;
    padding: 2px 0;
    line-height: 20px;
}

/deep/ .el-input--small .el-input__inner {
    width: 100%;
    padding: 0;
    line-height: 20px;
    cursor: pointer;
    background: rgba(244, 244, 244, 0);
    border: none;
}

/deep/ .el-textarea__inner {
    // min-height: 30px!important;
    // height: auto!important;
    background: rgba(244, 244, 244, 0);
    border: 0;
    resize: none;
}

.item-after {
    display: flex;
    justify-content: flex-start;
    align-items: center;

    &::after {
        display: inline-block;
        width: 70px;
        height: 18px;
        margin-left: 14px;
        vertical-align: sub;
        background-color: #fff;
        border: 1px solid #d8d8d8;
        border-radius: 2px;
        content: '';
    }
}

.input-box__label {
    visibility: hidden;
}
</style>
