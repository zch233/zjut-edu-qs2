

const numberValidator = (rule, value, callback) => {
  console.log(rule, value, '我是value');
  if (!Number.isInteger(Number(value))) {
    callback(new Error('请输入数字'))
  } else {
    callback()
  }
}

const state = () => ({
  validateMap: {
    number: [
      // { required: true, message: '请输入邮箱地址' },
      { validator: numberValidator, message: '只可输入数字' }
    ]
  },
  updateKey: +new Date()
})

const mutations = {
  setValidate: (state, validate) => {
      state.currentValidate = validate
  },
  setUpdateKey: (state, key) => {
    console.log(key, 'woshi');
    state.updateKey = key
  }
}

export default {
  namespaced: true,
  state,
  mutations
}
