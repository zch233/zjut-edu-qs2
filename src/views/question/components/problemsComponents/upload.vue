<template>
  <div class="Upload">
    <el-upload
      class="avatar-uploader"
      name="img"
      :action="`${envPath}/upload`"
      :show-file-list="false"
      :on-success="handleAvatarSuccess"
      :before-upload="beforeAvatarUpload"
      :disabled="disabled"
      :accept="fileTypes.join(',')"
    >
    <img v-if="imageUrl || item.input_value" :src="imageUrl || item.input_value" @click="handlePictureCardPreview()" class="avatar">
    <i v-else class="el-icon-plus avatar-uploader-icon"></i>
      <!-- <div v-else>
        <span class="el-upload-list__item-actions">
          <span
            class="el-upload-list__item-preview"
            @click="handlePictureCardPreview(file)"
          >
            <i class="el-icon-zoom-in"></i>
          </span>
        </span>
      </div> -->
    </el-upload>
    <el-dialog
      :visible.sync="dialogVisible"
      modal-append-to-body
      append-to-body
    >
      <img width="100%" :src="imageUrl || item.input_value" alt="">
    </el-dialog>
  </div>
</template>

<script>
import * as service from '../../service';

export default {
  props: ['item', 'disabled'],
  data() {
    return {
      dialogVisible: false,
      imageUrl: '',
      service,
      fileTypes: [
        "image/apng",
        "image/bmp",
        "image/gif",
        "image/jpeg",
        "image/pjpeg",
        "image/png",
        "image/webp",
        // "image/svg+xml",
        // "image/tiff",
        // "image/x-icon",
      ]
    };
  },
  computed: {
    envPath() {
      return process.env.VUE_APP_API_URL
    }
  },
  mounted() {
  },
  methods: {
    handleAvatarSuccess(res, file) {
      // this.imageUrl = URL.createObjectURL(file.raw);
      console.log(this.imageUrl, res);
      this.item.input_value = res.data.key
      this.imageUrl = res.data.url
    },
    beforeAvatarUpload(file) {
      const isIMG = this.fileTypes.includes(file.type);
      const isLt2M = file.size / 1024 / 1024 < 10;

      if (!isIMG) {
        this.$message.error('只能上传图片格式!');
      }
      if (!isLt2M) {
        this.$message.error('上传图片大小不能超过 10MB!');
      }
      return isIMG && isLt2M;
    },
    handlePictureCardPreview() {
      if (!this.disabled) return
      this.dialogVisible = true
    }
  }
}
</script>

<style lang="less" scoped>
  /deep/ .el-upload-list__item-actions {
    position: absolute;
    width: 100%;
    height: 100%;
    left: 0;
    top: 0;
    cursor: default;
    text-align: center;
    color: #fff;
    opacity: 0;
    font-size: 20px;
    background-color: rgba(0,0,0,.5);
    transition: opacity .3s;
  }
  /deep/ .avatar-uploader .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  /deep/ .avatar-uploader .el-upload:hover {
    border-color: #409EFF;
  }
  /deep/ .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    line-height: 178px;
    text-align: center;
  }
  .avatar {
    width: 178px;
    height: 178px;
    display: block;
  }
</style>
