import axios from 'axios'
import store from '@/store'
import router from '@/router'
import md5 from 'md5';
import { getPrefix } from '@/utils'
// import { cryptoInInterceptors } from "gupo-gm-crypto";

export const request = axios.create({
    baseURL: getPrefix() + process.env.VUE_APP_API_URL,
    timeout: 120 * 1000,
})

// cryptoInInterceptors(request);
export const delayRequest = (axiosRequestConfig) => ({
    start: () => request({ ...axiosRequestConfig, isDelayRequest: true }),
    cancel: () => removePending(axiosRequestConfig),
})
export const pending = new Map()
export const generateURL = (config) =>
    [config.method, config.url.replace(process.env.VUE_APP_API_URL, '')].filter(Boolean).join('&')

const addPending = (config) => {
    const url = generateURL(config)
    config.cancelToken =
        config.cancelToken ||
        new axios.CancelToken((cancel) => {
            if (!pending.has(url)) {
                // 如果 pending 中不存在当前请求，则添加进去
                pending.set(url, cancel)
            }
        })
}
/**
 * 移除请求
 * @param {Object} config
 */
const removePending = (config) => {
    const url = generateURL(config)
    if (pending.has(url)) {
        // 如果在 pending 中存在当前请求标识，且没有禁用，需要取消当前请求，并且移除
        pending.get(url)()
        pending.delete(url)
    }
}
/**
 * 清空 pending 中的请求（在路由跳转时调用）
 */
export const clearPending = () => {
    pending.forEach((cancel) => cancel())
    pending.clear()
}

request.interceptors.request.use(
    (config) => {
        const { token, orgId, systemCode, authCode } = store.getters
        const result_id = config?.data?.result_id || config?.params?.result_id;

        if (token) {
            config.headers['Authorization'] = 'Bearer ' + token
            if (config.headers.common)
            config.headers.common['Authorization'] = 'Bearer ' + token
        }
        if (authCode) {
            config.headers['auth-code'] = authCode
            if (config.headers.common)
            config.headers.common['auth-code'] = authCode
        }
        if (result_id) {
            config.headers['x-gp-rid'] = md5(`bmo-question-api${result_id}`);
            if (config.headers.common)
            config.headers.common['x-gp-rid'] = md5(`bmo-question-api${result_id}`);
        }

        if (orgId && systemCode) {
            if (config.method == 'post') {
                config.data = {
                  ...config.data,
                  system_code: systemCode,
                  org_id: orgId,
                };
              } else {
                config.params = {
                  ...config.params,
                  system_code: systemCode,
                  org_id: orgId,
                };
              }
        }
        // debugger
        if (!config.banRepeatCancel) removePending(config) // 在请求开始前，对之前的请求做检查取消操作
        addPending(config) // 将当前请求添加到 pending 中
        return config
    },
    (err) => {
        // Do something with index error
        alert('客户端网络错误')
        throw err
    }
)

// Add a response interceptor
request.interceptors.response.use(
    (response) => {
        // Do something with response data
        if(!response.config.banRepeatCancel){
            removePending(response.config) // 在请求结束后，移除本次请求
        }
        const data = response.data
        if (data.code == '200') {
            return data
        } else if (data.code === '403') {
            router.replace('/403')
            throw "无权限"
        } else if (data.code === '401') {
            // window.location.href = process.env.VUE_APP_LOGIN_URL
            throw "登录失效"
        } else if (data.code === '1000') {
            alert('授权失败，请重试')
            store.dispatch('user/getAuthCode')
            // window.location.href = process.env.VUE_APP_LOGIN_URL
            throw "授权失败"
        } else {
            // console.error('😭😭😭', response);
            // alert(data.message || '出错了');
            throw data
        }
    },
    (err) => {
        if (axios.isCancel(err)) {
            throw '💩💩💩请求已取消'
        }
        // alert('服务器开小差了，请刷新重试');
        throw err
    }
)
