<template>
    <div>
        <div v-if="!$attrs.preview" style="display: flex">
            <div>
                <el-upload
                    ref="uploader"
                    action="#"
                    list-type="picture-card"
                    :auto-upload="true"
                    :before-upload="handleBeforeUpload"
                    :on-change="handleUpload"
                    :file-list="fileList"
                    :class="{ has_file: hasFile, no_has_file: !hasFile }"
                >
                    <i slot="default" class="el-icon-plus" />
                    <div slot="file" slot-scope="{ file }">
                        <img class="el-upload-list__item-thumbnail" :src="file.url" alt="" />
                        <span class="el-upload-list__item-actions">
                            <span class="el-upload-list__item-preview" @click="handlePictureCardPreview(file)">
                                <i class="el-icon-zoom-in" />
                            </span>
                            <span v-if="!disabled" class="el-upload-list__item-delete" @click="handleDownload(file)">
                                <i class="el-icon-download" />
                            </span>
                            <span v-if="!disabled" class="el-upload-list__item-delete" @click="handleRemove(file)">
                                <i class="el-icon-delete" />
                            </span>
                        </span>
                    </div>
                </el-upload>
            </div>
        </div>
        <div v-else>
            <img width="228" height="128" :src="$attrs.value" alt="" />
        </div>
        <el-dialog
            v-loading="loading"
            :visible.sync="dialogVisible"
            append-to-body
            custom-class="image-dialog"
            title="编辑图片"
            element-loading-text="正在上传中"
        >
            <vueCropper
                ref="cropper"
                :img="dialogImageUrl"
                :output-size="1"
                output-type="png"
                style="width: 100%; height: 448px"
                :full="true"
                :original="true"
                :center-box="true"
                :fixed-box="false"
                :auto-crop="true"
                :auto-crop-width="448"
                :auto-crop-height="448"
                :info-true="true"
                :enlarge="enlarge"
                :can-scale="false"
            />
            <div style="position: relative">
                <span class="size-label" style="left: -8px">缩放</span>
                <el-slider v-model="size" :show-tooltip="false" />
                <span class="size-label" style="right: -8px">放大</span>
            </div>
            <template v-slot:footer>
                <div>
                    <!-- <el-button size="large">
            重新上传
          </el-button> -->
                    <el-button size="large" @click="dialogVisible = false"> 取消 </el-button>
                    <el-button type="primary" size="large" @click="uploadFile"> 保存 </el-button>
                </div>
            </template>
        </el-dialog>
        <el-dialog :visible.sync="modal" append-to-body custom-class="image-dialog">
            <img width="100%" :src="modalSrc" alt="" />
        </el-dialog>
    </div>
</template>

<script>
import { VueCropper } from 'vue-cropper'
import { request } from '@/utils/http/index'
import axios from 'axios'
const upload = (data) => {
    return axios.post(`${process.env.VUE_APP_API_URL}/upload`, data)
    // request({
    //     url: `/upload`,
    //     // url: 'https://cnodejs.org/api/v1/topics',
    //     method: 'post',
    //     data: data,
    // })
}

export default {
    name: 'BaseImageUpload',
    components: {
        VueCropper,
    },
    data() {
        return {
            imageList: 0,
            dialogImageUrl: '',
            dialogVisible: false,
            disabled: false,
            fileList: [],
            first: true,
            size: 50,
            modal: false,
            modalSrc: '',
            enlarge: 0.2,
            currentFile: {},
            loading: false,
            isUploading: false,
            imgUrl: {}
        }
    },
    computed: {
        hasFile() {
            return this.fileList.length >= 1
        },
    },
    watch: {
        size(newVal, oldVal) {
            this.$refs.cropper.changeScale((newVal - oldVal) * 1.5)
        },
        '$attrs.value': {
            handler(value) {
                // debugger
                if (value && !this.isUploading) {
                    if (this.fileList.length === 0 && value.length > 0) {
                        this.fileList.push({
                            url: value,
                        })
                    }
                }
            },
            immediate: true,
        },
    },
    methods: {
        finish(type) {
            if (type === 'blob') {
                this.$refs.cropper.getCropBlob((data) => {
                    var img = window.URL.createObjectURL(data)
                    this.modal = true
                    this.modalSrc = img
                })
            } else {
                this.$refs.cropper.getCropData((data) => {
                    this.modal = true
                    this.modalSrc = data
                })
            }
        },
        handleRemove() {
            this.size = 50
            this.dialogImageUrl = ''
            this.fileList = []
            this.$refs.uploader.clearFiles()
            this.$emit('input', '')
        },
        handlePictureCardPreview() {
            this.dialogImageUrl = this.originFile.url
            this.currentFile = {
                url: this.originFile.url,
            }
            // console.log(file)
            this.dialogVisible = true
            // this.size = 50
        },
        handleDownload(file) {
            console.log(file)
        },
        urlToBase64(url) {
            return new Promise((resolve, reject) => {
                const image = new Image()
                image.onload = function () {
                    const canvas = document.createElement('canvas')
                    canvas.width = this.naturalWidth
                    canvas.height = this.naturalHeight
                    // 将图片插入画布并开始绘制
                    canvas.getContext('2d').drawImage(image, 0, 0)
                    // result
                    const result = canvas.toDataURL('image/png')
                    resolve(result)
                }
                // CORS 策略，会存在跨域问题https://stackoverflow.com/questions/20424279/canvas-todataurl-securityerror
                image.setAttribute('crossOrigin', 'Anonymous')
                image.src = url
                // 图片加载失败的错误处理
                image.onerror = () => {
                    reject(new Error('转换失败'))
                }
            })
        },
        handleBeforeUpload(file) {
            console.log(file, '我是file我是file我是file');
            this.imgUrl = file
            this.dialogVisible = true
            this.size = 50
        },
        uploadFile() {
            this.fileList = []
            this.$refs.uploader.clearFiles()
            this.loading = true
            this.isUploading = false
            console.log(this.$refs.cropper, 'this.$refs.cropper');
            this.$refs.cropper.getCropBlob(res => {
                const img = new File([res], 'img.jpg', { type: 'image/jpeg' })
                const formData = new FormData()
                formData.append('img', img)
                upload(formData).then((res) => {
                    console.log(res, '我是里面的res');
                    // debugger
                    this.$emit('input', res.data.data[0].url || res.data.data.url, res.data.data[0].key || res.data.data.key)
                    this.fileList = [
                        {
                            url: res.data.data[0]?.url || res.data.data.url,
                        },
                    ]
                    this.loading = false
                    this.dialogVisible = false
                    this.imageList = 0
                    this.isUploading = false
                    return true
                })
            })
            // this.$refs.cropper.getCropData((data) => {
            //     console.log(data, '我是imgData');
            //     /** 存储到后端Service 改造 */
            //     upload({
            //         img: data,
            //     }).then((res) => {
            //         // debugger
            //         this.$emit('input', res.data.path || res.data[0])
            //         this.fileList = [
            //             {
            //                 url: data,
            //             },
            //         ]
            //         this.loading = false
            //         this.dialogVisible = false
            //         this.imageList = 0
            //         this.isUploading = false
            //         return true
            //     })
            // })
        },
        handleUpload(file) {
            this.currentFile = file
            this.originFile = file
            this.dialogImageUrl = file.url
            console.log(file, '我是file');
            return false
        },
    },
}
</script>
<style lang="less" scoped>
.el-radio-group {
    display: flex;
    margin-top: -8px;
    // margin-top: -48px;
}

::v-deep .image-radio {
    display: flex;
    text-align: center;
    align-items: center;
}
</style>
<style lang="less">
.el-upload-list--picture-card {
    display: none;
}

.el-upload--picture-card,
.el-upload-list--picture-card .el-upload-list__item {
    width: 112px;
    height: 112px;
    // margin: 0 8px 24px 0;
}

.el-upload--picture-card i {
    line-height: 50px;
    vertical-align: text-bottom;
}

.has_file {
    width: 112px;
    height: 112px;
    margin-right: 8px;

    .el-upload.el-upload--picture-card {
        display: none;
    }

    .el-upload-list--picture-card {
        display: inline;
    }
}

.no_has_file {
    margin-right: 8px;
}

.image-dialog {
    position: relative;
    width: 900px !important;
    height: 650px !important;
    padding: 0 36px;

    .el-dialog__header {
        padding: 20px;
        padding-bottom: 10px;
        font-size: 18px;
        font-weight: 700;
        text-align: center;
        border-bottom: 1px solid #ccd3d9;
    }

    .el-dialog__body {
        height: 500px;
    }

    .el-dialog__footer {
        position: absolute;
        bottom: 0;
        left: 0;
        display: flex;
        width: 100%;
        justify-content: center;
    }

    .size-label {
        position: absolute;
        bottom: -12px;
        font-size: 14px;
    }
}
</style>
