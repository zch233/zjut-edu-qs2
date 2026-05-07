<template>
  <div class="statistic" v-loading="loading">
    <h1 class="title">问卷统计</h1>

    <!-- 左右布局容器 -->
    <div class="main-layout">
      <!-- 左侧题目列表 -->
      <div class="left-sidebar">
        <div class="sidebar-title">问卷题目</div>
        <div v-for="(item, idx) in questions" :key="item.question_id" class="question-item"
          :class="{ active: activeQuestion === item }" @click="activeQuestion = item">
          {{ idx + 1 }}.
          {{ item.question_title }}
        </div>
      </div>

      <!-- 右侧统计内容 -->
      <div class="right-content">
        <!-- 问卷题目1 统计 -->
        <div v-if="['checkbox', 'radio'].includes(activeQuestion.type)" class="question-statistic">
          <h2 class="question-title">{{ activeQuestion.question_title }}</h2>

          <!-- 图表类型切换 -->
          <div class="chart-tabs">
            <el-tabs v-model="activeChart1" size="small">
              <el-tab-pane label="表格" name="table">
                <div v-if="activeQuestion.option_statistics.length" class="statistic-table">
                  <div class="table-row" v-for="(option, index) in activeQuestion.option_statistics" :key="index">
                    <div class="row-content">
                      <div class="option-label">{{ index + 1 }}</div>
                      <div class="progress-container">
                        <div class="progress-container-des">
                          <p>{{ option.option_text }}</p>
                          <div v-if="option.input_values.length" class="detail-link" @click="toggleDetail(option)">
                            {{ option.showMore ? '收起' : '展开' }}详情
                          </div>
                        </div>
                        <el-progress :percentage="option.percent" :color="getOptionColor(index)" :stroke-width="10"
                          :show-text="false" />
                      </div>
                      <div class="option-count">{{ option.count }}次 / {{ option.percent }}%</div>
                    </div>

                    <!-- 详情展开区域 -->
                    <div v-if="option.showMore" class="detail-panel">
                      <div class="detail-item" v-for="(detail, idx) in option.input_values" :key="idx">
                        {{ detail }}
                      </div>
                    </div>
                  </div>
                  <div class="total-row">
                    <div class="total-label">总填写</div>
                    <div class="total-count">{{ activeQuestion.total }}</div>
                  </div>
                </div>
                  <div v-else class="chart-empty">暂无数据</div>
              </el-tab-pane>
              <el-tab-pane label="饼图" name="pie">
                <div v-if="hasOptionStatistics" class="chart-container" ref="pieChart"></div>
                <div v-else class="chart-empty">暂无数据</div>
              </el-tab-pane>
              <el-tab-pane label="柱状图" name="bar">
                <div v-if="hasOptionStatistics" class="chart-container" ref="barChart"></div>
                <div v-else class="chart-empty">暂无数据</div>
              </el-tab-pane>
            </el-tabs>
          </div>

        </div>

        <!-- 问卷题目2 统计 -->
        <div v-else class="question-statistic">
          <h2 class="question-title">{{ activeQuestion.question_title }}</h2>

          <!-- 图表类型切换 -->
          <div class="chart-tabs">
            <el-tabs v-model="activeChart2" size="small">
              <el-tab-pane label="表格" name="table"></el-tab-pane>
            </el-tabs>
          </div>

          <!-- 填空统计表格 -->
          <div class="statistic-table fill-table">
            <div class="table-header">
              <div class="header-item">结果</div>
            </div>
            <div class="table-row" v-for="(row, index) in activeQuestion.input_values" :key="index">
              <div class="row-content">
                <div class="row-item">{{ row }}</div>
              </div>
            </div>
            <div class="total-row">
              <div class="total-label">总填写</div>
              <div class="total-count">{{ activeQuestion.total }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import * as service from './service'
import * as echarts from 'echarts'

export default {
  data() {
    return {
      activeQuestion: {},
      // questions: [
      //   {
      //     "input_values": [],
      //     "option_statistics": [
      //       {
      //         "count": 20,
      //         "input_values": ["详情1", "详情2", "详情3"],
      //         "option_id": 1,
      //         "option_text": "选项A",
      //         "percent": 10
      //       },
      //       {
      //         "count": 140,
      //         "input_values": ["详情1", "详情2", "详情3"],
      //         "option_id": 2,
      //         "option_text": "选项B",
      //         "percent": 70
      //       },
      //       {
      //         "count": 20,
      //         "input_values": ["详情1", "详情2", "详情3"],
      //         "option_id": 3,
      //         "option_text": "选项C",
      //         "percent": 10
      //       },
      //       {
      //         "count": 20,
      //         "input_values": ["详情1", "详情2", "详情3"],
      //         "option_id": 4,
      //         "option_text": "选项D",
      //         "percent": 10
      //       }
      //     ],
      //     "question_id": 1,
      //     "question_title": "问卷题目1",
      //     "total": 200,
      //     "type": "radio"
      //   },
      //   {
      //     "input_values": [],
      //     "option_statistics": [],
      //     "question_id": 2,
      //     "question_title": "问卷题目2（填空）",
      //     "total": 638,
      //     "type": "text"
      //   }
      // ],
      questions: [],
      activeChart1: 'table',
      activeChart2: 'table',
      loading: false,
      pieChartInstance: null,
      barChartInstance: null,
    }
  },
  computed: {
    hasOptionStatistics() {
      const list = this.activeQuestion && this.activeQuestion.option_statistics
      return Array.isArray(list) && list.length > 0
    },
    optionStatistics() {
      const list = this.activeQuestion && this.activeQuestion.option_statistics
      return Array.isArray(list) ? list : []
    },
    activeQuestionTotal() {
      const total = this.activeQuestion && this.activeQuestion.total
      const n = Number(total)
      return Number.isFinite(n) ? n : 0
    }
  },
  watch: {
    'activeQuestion.question_id'() {
      this.$nextTick(() => this.refreshCharts())
    },
    activeChart1() {
      this.$nextTick(() => this.refreshCharts())
    }
  },
  mounted() {
    this.loadData()
    window.addEventListener('resize', this.handleResize, { passive: true })
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize)
    this.disposeCharts()
  },
  methods: {
    async loadData() {
      this.loading = true
      const { data } = await service.getStatistic(this.$route.query)
      this.loading = false
      this.questions = data
      this.activeQuestion = this.questions[0]
      this.$nextTick(() => this.refreshCharts())
    },
    getOptionColor(index) {
      const colors = [
        '#409EFF', '#67C23A', '#E6A23C', '#F56C6C', '#909399',
        '#1890FF', '#52C41A', '#FAAD14', '#F5222D', '#722ED1',
        '#13C2C2', '#FA8C16', '#EB2F96', '#389E0D', '#137CBD',
        '#722ED1', '#13C2C2', '#FA8C16', '#EB2F96', '#389E0D'
      ]
      return colors[index % colors.length]
    },
    toggleDetail(option) {
      this.$set(option, 'showMore', !option.showMore)
    },
    handleResize() {
      if (this.pieChartInstance) this.pieChartInstance.resize()
      if (this.barChartInstance) this.barChartInstance.resize()
    },
    disposeCharts() {
      if (this.pieChartInstance) {
        this.pieChartInstance.dispose()
        this.pieChartInstance = null
      }
      if (this.barChartInstance) {
        this.barChartInstance.dispose()
        this.barChartInstance = null
      }
    },
    ensurePieChart() {
      if (!this.$refs.pieChart) return null
      if (!this.pieChartInstance) {
        this.pieChartInstance = echarts.init(this.$refs.pieChart)
      }
      return this.pieChartInstance
    },
    ensureBarChart() {
      if (!this.$refs.barChart) return null
      if (!this.barChartInstance) {
        this.barChartInstance = echarts.init(this.$refs.barChart)
      }
      return this.barChartInstance
    },
    refreshCharts() {
      if (!this.hasOptionStatistics) {
        this.disposeCharts()
        return
      }
      if (this.activeChart1 === 'pie') this.renderPie()
      if (this.activeChart1 === 'bar') this.renderBar()
    },
    renderPie() {
      const chart = this.ensurePieChart()
      if (!chart) return
      const total = this.activeQuestionTotal || this.optionStatistics.reduce((sum, o) => sum + Number(o.count || 0), 0)
      const data = this.optionStatistics.map((o, idx) => ({
        name: o.option_text || `选项${idx + 1}`,
        value: Number(o.count || 0)
      }))
      chart.setOption(
        {
          color: this.optionStatistics.map((_, idx) => this.getOptionColor(idx)),
          tooltip: {
            trigger: 'item',
            formatter: params => {
              const value = Number(params.value || 0)
              const percent = total > 0 ? ((value / total) * 100).toFixed(2) : '0.00'
              return `${params.name}<br/>${value} 次（${percent}%）`
            }
          },
          legend: {
            type: 'scroll',
            bottom: 0
          },
          series: [
            {
              name: '统计',
              type: 'pie',
              radius: ['35%', '65%'],
              center: ['50%', '45%'],
              avoidLabelOverlap: true,
              itemStyle: { borderRadius: 6, borderColor: '#fff', borderWidth: 2 },
              label: {
                formatter: params => {
                  const value = Number(params.value || 0)
                  const percent = total > 0 ? ((value / total) * 100).toFixed(0) : '0'
                  return `${params.name}\n${percent}%`
                }
              },
              labelLine: { length: 10, length2: 12 },
              data
            }
          ]
        },
        true
      )
      chart.resize()
    },
    renderBar() {
      const chart = this.ensureBarChart()
      if (!chart) return
      const names = this.optionStatistics.map((o, idx) => o.option_text || `选项${idx + 1}`)
      const values = this.optionStatistics.map(o => Number(o.count || 0))
      chart.setOption(
        {
          color: ['#409EFF'],
          tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
          grid: { left: 20, right: 20, top: 20, bottom: 40, containLabel: true },
          xAxis: {
            type: 'category',
            data: names,
            axisLabel: { interval: 0, rotate: names.length > 6 ? 30 : 0 }
          },
          yAxis: { type: 'value', minInterval: 1 },
          series: [
            {
              name: '次数',
              type: 'bar',
              data: values,
              barMaxWidth: 40,
              itemStyle: {
                color: params => this.getOptionColor(params.dataIndex)
              },
              label: { show: true, position: 'top' }
            }
          ]
        },
        true
      )
      chart.resize()
    }
  }
}
</script>

<style lang="less" scoped>
.statistic {
  padding: 20px;
  background: #f5f7fa;
  min-height: 100vh;

  .title {
    margin-top: 0;
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 20px;
    color: #303133;
  }

  .main-layout {
    display: flex;
    gap: 20px;
    align-items: flex-start;
  }

  .left-sidebar {
    width: 200px;
    background: white;
    border-radius: 4px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    padding: 15px 0;
    flex-shrink: 0;

    .sidebar-title {
      font-size: 16px;
      font-weight: bold;
      padding: 0 15px 15px;
      border-bottom: 1px solid #ebeef5;
      margin-bottom: 10px;
      color: #303133;
    }

    .question-item {
      padding: 12px 15px;
      cursor: pointer;
      transition: all 0.3s;
      color: #606266;
      font-size: 14px;

      &:hover {
        background: #f5f7fa;
        color: #409eff;
      }

      &.active {
        background: #ecf5ff;
        color: #409eff;
        border-right: 3px solid #409eff;
      }
    }
  }

  .right-content {
    flex: 1;
    min-width: 0;
  }

  .question-statistic {
    background: white;
    padding: 20px;
    border-radius: 4px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

    .question-title {
      font-size: 18px;
      font-weight: bold;
      margin-bottom: 15px;
      color: #303133;
    }

    .chart-tabs {
      margin-bottom: 20px;
    }

    .statistic-table {
      border: 1px solid #ebeef5;
      border-radius: 4px;
      overflow: hidden;

      .table-row {
        border-bottom: 1px solid #ebeef5;

        &:last-child {
          border-bottom: none;
        }

        .row-content {
          display: flex;
          align-items: center;
          padding: 12px 15px;

          .option-label {
            width: 50px;
            font-weight: 500;
            flex-shrink: 0;
          }

          .progress-container {
            flex: 1;
            margin: 0 15px;
            min-width: 0;

          }

          .progress-container-des {
            font-size: 14px;
            color: #606266;
            line-height: 1.5;
            margin-bottom: .4em;
            display: flex;
            align-items: center;
          }

          .option-count {
            width: 120px;
            text-align: right;
            flex-shrink: 0;
          }

          .other-tag {
            margin: 0 10px;
            padding: 2px 8px;
            background: #ecf5ff;
            color: #409eff;
            border-radius: 10px;
            font-size: 12px;
            flex-shrink: 0;
          }

          .detail-link {
            color: #409eff;
            cursor: pointer;
            margin-left: 10px;
            font-size: 14px;
            flex-shrink: 0;

            &:hover {
              text-decoration: underline;
            }
          }
        }

        .detail-panel {
          padding: 10px 15px 10px 65px;
          background: #f5f7fa;
          border-top: 1px dashed #ebeef5;

          .detail-item {
            padding: 8px 0;
            border-bottom: 1px solid #ebeef5;
            color: #606266;
            font-size: 14px;

            &:last-child {
              border-bottom: none;
            }
          }
        }
      }

      .total-row {
        display: flex;
        justify-content: space-between;
        padding: 12px 15px;
        background: #f5f7fa;
        font-weight: bold;

        .total-label {
          font-size: 14px;
        }

        .total-count {
          font-size: 16px;
          color: #409eff;
        }
      }
    }

    .fill-table {
      .table-header {
        display: flex;
        background: #f5f7fa;
        padding: 12px 15px;
        font-weight: bold;
        border-bottom: 1px solid #ebeef5;

        .header-item {
          flex: 1;
          text-align: left;
        }
      }

      .table-row {
        .row-content {
          display: flex;

          .row-item {
            flex: 1;
            text-align: left;
            padding: 12px 15px;
          }
        }
      }
    }

    .chart-container {
      width: 100%;
      height: 360px;
    }

    .chart-empty {
      padding: 40px 0;
      text-align: center;
      color: #909399;
    }
  }
}
</style>
