import { request } from '@/utils/http/index'
export function topics(params, executor) {
    return request({
        url: `https://cnodejs.org/api/v1/topics`,
        method: 'get',
        params,
        banRepeatCancel: true,
        cancelToken: new $CancelToken(executor),
    })
}

// export const task_list = (data) =>
//     $axios({
//         url: '/task/task_list',
//         method:  'get',
//         params:data,
//         // banRepeatCancel: true, //重复请求 将会被取消
//     });
export const task_list = (data, executor) =>
    request({
        url: 'https://cnodejs.org/api/v1/topics',
        method: 'get',
        params: data,
        // banRepeatCancel: true, //重复请求 将会被取消
    })
