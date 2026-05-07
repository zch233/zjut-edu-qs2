<template>
  <div class="TimeSelect">
    <el-time-picker
      v-model="item.input_value"
      placeholder="选择时间"
      value-format="HH:mm"
      format="HH:mm"
      arrow-control
      >
      <!-- :disabled="disabled" -->
    </el-time-picker>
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
