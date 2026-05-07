import { request } from '@/utils/http'

export const getAuthCode = () =>
    request({
        url: '/get-authcode',
        method: 'get',
        params: { app_id: 'ai-xiaogu-health-api' },
    })
