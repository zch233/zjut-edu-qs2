import router from '@/router'
import { cloneDeep } from 'lodash'
import { getAuthCode } from '@/api/auth'
// import { login } from '@/api/login.js'
const state = () => ({
    userInfo: null,
    systemCode: null,
    orgId: null,
    token: null,
    code: null,
    fillInToken: null,
    resultId: null,
    resultMode: null,
    authCode: null,
})
const mutations = {
    CHANG_UESRINFO: (state, info) => {
        state.userInfo = cloneDeep(info)
    },
    SET_SYS_CODE: (state, systemCode) => {
        state.systemCode = systemCode
    },
    SET_ORG_ID: (state, orgId) => {
        state.orgId = orgId
    },
    SET_TOKEN: (state, token) => {
        state.token = token
    },
    SET_AUTH_CODE: (state, token) => {
        state.authCode = token
    },
    SET_CODE: (state, code) => {
        state.code = code
    },
    SET_RESULT_ID: (state, resultId) => {
        state.resultId = resultId
    },
    SET_FILL_IN_TOKEN: (state, fillInToken) => {
        state.fillInToken = fillInToken
    },
    SET_RESULT_MODE: (state, RESULT_MODE) => {
        state.resultMode = RESULT_MODE
    },
}

const actions = {
    async login({ commit }, userInfo) {
        // try {
        //     const res = await login(userInfo)
        //     console.log('store', res)
        //     commit('CHANG_UESRINFO', res.data)
        //     return res
        // } catch (error) {
        //     console.log('112212121', error)
        //     return false
        // }
    },
    async getAuthCode({ commit }) {
        const {data} = await getAuthCode()
        commit('SET_AUTH_CODE', data)
    },
    logout({ commit }) {
        commit('CHANG_UESRINFO', null)
        window.location.href = process.env.VUE_APP_LOGIN_URL
    },
}
export default {
    namespaced: true,
    state,
    mutations,
    actions,
}
