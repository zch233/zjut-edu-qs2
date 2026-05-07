import Vue from 'vue'
import VueRouter from 'vue-router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import { clearPending } from '@/utils/http/index.js'
import store from '@/store'
import { initCrypto } from "gupo-gm-crypto";
import { isCodeMode } from '@/utils'
Vue.use(VueRouter)

const routes = [
    {
        path: '/auth',
        name: 'Auth',
        component: () => import('@/views/Auth'),
        meta: { title: '验证', exclude: true },
    },
    {
        path: '/404',
        component: () => import(/* webpackChunkName: "404" */ '@/views/404'),
        meta: { title: '404', exclude: true },
        hidden: true,
    },
    {
        path: '/resultMain',
        name: 'resultMain',
        component: () => import(/* webpackChunkName: "404" */ '@/views/resultMain'),
        meta: { title: 'resultMain', exclude: true },
        hidden: true,
    },

    {
        path: '/xs/fillIn',
        name: 'XSFillIn',
        component: () => import('@/views/question/xsFillIn'),
        meta: { title: '填报', exclude: true},
    },
    {
            path: '/question/statistic',
            component: () => import(`@/views/question/statistic`),
            meta: {
                icon: '',
                title: '问卷统计',
                exclude: true
            },
            children: [],
        },
]

const router = new VueRouter({
    mode: 'hash',
    base: window.__MICRO_APP_BASE_ROUTE__ || process.env.BASE_URL,
    routes,
})

router.beforeEach(async (to, from, next) => {
    await initCrypto({ baseURLs: process.env.VUE_APP_API_URL, debug: 'cancelKey' });
    clearPending()
    NProgress.start()
    const { token: queryToken, center_token, system_code: querySystemCode, org_id: orgId, code: queryCode } = to.query
    const current_token = center_token || queryToken
    const { token, authCode } = store.getters
    if (current_token && current_token !== token) {
        store.commit('user/SET_TOKEN', current_token)
        store.commit('user/SET_SYS_CODE', querySystemCode)
        store.commit('user/SET_CODE', queryCode)
        store.commit('user/SET_ORG_ID', orgId)
    }
    if (isCodeMode() && !authCode) {
        await store.dispatch('user/getAuthCode');
    }
    if (!to.meta.exclude) {
        if (Object.keys(store.state.permission.userInfo).length === 0) await store.dispatch('permission/initUser')
        if (!store.state.permission.hasRoute) {
            const { redirectRoute } = await store.dispatch('permission/initRoutes')
            next({ ...to, replace: true, path: to.fullPath === '/' ? redirectRoute : to.fullPath })
            return
        }
        next()
    } else {
        next()
    }
})
router.afterEach(() => {
    NProgress.done()
})
export default router
