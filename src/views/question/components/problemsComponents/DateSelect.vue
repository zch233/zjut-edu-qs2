<template>
  <div class="DateSelect">
    <el-date-picker
      v-model="item.input_value"
      type="date"
      placeholder="选择日期"
      value-format="yyyy-MM-dd"
      >
      <!-- :disabled="disabled" -->
    </el-date-picker>
  </div>
</template>

<script>
export default {
  props: ['item', 'disabled'],
  components: {
  },
  data() {
      return {
        value: ''
      }
  },
  methods: {
  },
}
</script>

<style lang="less" scoped>
</style>
