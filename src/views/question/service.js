import { request } from '@/utils/http/index'

export const create = (data, executor) =>
    request({
        url: '/center/wenjuan/create',
        // url: 'https://cnodejs.org/api/v1/topics',
        method: 'post',
        data: data,
    })
export const save = (data, executor) =>
    request({
        url: '/center/wenjuan/save',
        // url: 'https://cnodejs.org/api/v1/topics',
        method: 'post',
        data: data,
    })

export const show = (data, executor) =>
    request({
        url: '/center/wenjuan/show',
        // url: 'https://cnodejs.org/api/v1/topics',
        method: 'get',
        params: data,
    })

export const find = (data) =>
    request({
        url: '/center/wenjuan/list',
        // url: 'https://cnodejs.org/api/v1/topics',
        method: 'get',
        params: data,
    })
export const submit = (data) =>
    request({
        url: '/center/answer/submit',
        // url: 'https://cnodejs.org/api/v1/topics',
        method: 'post',
        data: data,
    })
export const findResult = (data) =>
    request({
        url: '/center/result/list',
        // url: 'https://cnodejs.org/api/v1/topics',
        method: 'get',
        params: data,
    })

export const showResult = (data) =>
    request({
        url: '/center/result/show',
        // url: 'https://cnodejs.org/api/v1/topics',
        method: 'get',
        params: data,
    })

export const getPrefill = (data) => 
    request({
        url: '/center/answer/get-prefill-data',
        // url: 'https://cnodejs.org/api/v1/topics',
        method: 'get',
        params: data,
    })

export const remove = (data) =>
    request({
        url: `/center/wenjuan/delete?code=${data.code}`,
        // url: 'https://cnodejs.org/api/v1/topics',
        method: 'post',
    })

export const upload = (data) =>
    request({
        url: `/upload`,
        // url: 'https://cnodejs.org/api/v1/topics',
        method: 'post',
        body: data,
    })
export const evaluate = (data) =>
    request({
        url: `/center/wenjuan/evaluate`,
        // url: 'https://cnodejs.org/api/v1/topics',
        method: 'post',
        data: data,
    })
export const evaluateElement = (data) =>
    request({
        url: `/center/wenjuan/element-evaluate`,
        // url: 'https://cnodejs.org/api/v1/topics',
        method: 'post',
        data,
    })
export const evaluateElementGet = (params) =>
    request({
        url: `/center/wenjuan/get-element-evaluate`,
        // url: 'https://cnodejs.org/api/v1/topics',
        method: 'get',
        params,
    })
    // 获取问卷填报地址
export const mobileUrl = (data) =>
    request({
        url: `/center/wenjuan/preview-url`,
        method: 'get',
        params: data,
    })

export const updateBaseInfo = (data) =>
    request({
        url: '/center/wenjuan/content/save',
        method: 'post',
        data
    })

export const tagList = (data) =>
    request({
        url: '/tag/list',
        method: 'get',
        ...data
    })

export const classList = (data) =>
    request({
        url: '/classify/list',
        method: 'get',
        ...data
    })

export const getBaseInfo = (data) =>
    request({
        url: '/center/wenjuan/content/detail',
        method: 'get',
        params: data
    })

export const getVersions = (data) =>
    request({
        url: '/center/wenjuan/version/list',
        method: 'get',
        params: data
    })

export const releaseVersion = (data) =>
    request({
        url: '/center/wenjuan/publish',
        method: 'post',
        data
    })

export const getBusinessOptions = (params) =>
    request({
        url: '/center/wenjuan/get-business-field-option',
        method: 'get',
        params
    })

export const getStatistic = (data) =>
    request({
        url: '/questionnaire/statistics',
        method: 'post',
        data
    })
