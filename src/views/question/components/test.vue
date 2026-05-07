<template>
  <el-form-item
      :prop="item.uuid"
      :rules="[
          { required: true, message: '请输入邮箱地址' },
      ]"
  >
      <div>
        <el-input style="width: 400px; margin-left: 16px" :readonly="disabled"  v-model="item.input_value"></el-input>
      </div>
  </el-form-item>
</template>

<script>
export default {
  props: ['item', 'disabled'],
  mounted() {
      this.$on('el.form.change', () => {
          console.log('el.form.change')
      })
  },
  data() {
      return {
          count: 1,
      }
  },
}
</script>

<style></style>
