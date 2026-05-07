<script>
import _ from 'lodash'
import { updateBaseInfo, tagList, classList, getBaseInfo } from './service'

export default {
  props: [],
  data() {
    return {
      form: {
        title: '',
        category_names: '',
        tags: [],
        descpt: '',
          is_repeat_submit: 0,
          is_tentative: 0,
        // status_code: 'draft'
      },
      groups: [
        { label: '分类一', value: 1 },
        { label: '分类二', value: 2 },
      ],
      tags: [
        { label: '标签一', value: 1 },
        { label: '标签二', value: 2 },
        { label: '标签三', value: 3 },
        { label: '标签四', value: 4 },
        { label: '标签五', value: 5 },
      ],
      rules: {
        title: [
          { required: true, message: '请输入问卷标题', trigger: 'change' },
        ],
        category_names: [
          { required: false, message: '请选择问卷分类', trigger: 'change' },
        ],
        tags: [
          { type: 'array', required: false, message: '请选择问卷标签', trigger: 'change' },
        ],
        descpt: [
          { required: false, message: '请选择问卷介绍', trigger: 'change' },
        ],
      }
    }
  },
  mounted() {
    this.getTagsAndGroups()
    this.getDetail()
  },
  methods: {
    async getDetail() {
      const { data } = await getBaseInfo({ code: this.$route.query.code })
      console.log((data));
      Object.assign(this.form, data)
    },
    async getTagsAndGroups() {
      const typeMap = {
        groups: classList,
        tags: tagList,
      };
      for (let key in typeMap) {
        const { data } = await typeMap[key]({ params: { fetch_all: 1 } });
        this[key] = data.map((item) => {
          return {
            label: item.name,
            value: item.name,
            ...item,
          };
        });
      }
    },
    submitForm() {
      this.$refs['form'].validate(async (valid) => {
        if (valid) {
          const { code } = await updateBaseInfo({
            ...this.form,
            code: this.$route.query.code
          })
          if (code == '200') {
            this.$message.success('更新成功')
            this.$emit('update')
          }
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    resetForm() {
      this.$refs['form'].resetFields();
    }
  },
}
</script>

<template>
  <div id="setting">
    <el-form ref="form" :model="form" :rules="rules" label-width="90px" style="max-width: 70%;">
      <el-form-item label="问卷标题" prop="title" style="max-width: 400px;">
        <el-input
          v-model="form.title"
          maxlength="20"
          placeholder="请输入问卷标题"
        ></el-input>
      </el-form-item>
      <el-form-item label="分类" prop="category_names">
        <el-select v-model="form.category_names" filterable placeholder="请选择分类">
          <el-option
            v-for="item in groups"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="标签" prop="tags">
        <el-select v-model="form.tags" multiple filterable placeholder="请选择标签">
          <el-option
            v-for="(item, index) in tags"
            :key="item.value + index"
            :label="item.label || '-'"
            :value="item.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <!-- <el-form-item label="状态" prop="status_code">
        <el-select v-model="form.status_code" placeholder="请选择标签">
          <el-option
            v-for="item in [{ label: '草稿', value: 'draft' }, { label: '已发布', value: 'published' }]"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </el-form-item> -->
      <el-form-item label="可重复提交" prop="is_repeat_submit">
        <el-radio-group
          v-model="form.is_repeat_submit"
        >
            <el-radio :label="0">否</el-radio>
            <el-radio :label="1">是</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="可暂存" prop="is_tentative">
        <el-radio-group
          v-model="form.is_tentative"
        >
            <el-radio :label="0">否</el-radio>
            <el-radio :label="1">是</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="问卷介绍" prop="descpt">
        <el-input
          v-model="form.descpt"
          type="textarea"
          placeholder="请输入问卷介绍"
          :rows="3"
        ></el-input>
      </el-form-item>
      <el-form-item>
        <el-button @click="$emit('close')">取消</el-button>
        <el-button type="primary" @click="submitForm()">提交</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<style lang="less" scoped>
.setting {

}
</style>
