import router from '@/router'
import Layout from '@/layout/index'
import { otherPage, menuPage, button } from '@/router/mock'
import { request } from '@/utils/http/index'
import store from '@/store'
import { getPrefix } from '@/utils'

const devMode = true // 使用 本地 routerList.js 数据，调试使用

const state = () => ({
    menuList: [],
    hasRoute: false,
    permission: [],
    userInfo: {},
})
const mutations = {
    SET_MENUS: (state, menus) => {
        state.menuList = menus
    },
    SET_HAS_ROUTE: (state, data) => {
        state.hasRoute = data
    },
    SET_PERMISSION: (state, data) => {
        state.permission = data
    },
    CHANG_UESRINFO: (state, info) => {
        state.userInfo = info
    },
}

const actions = {
    async initUser({ commit }) {
        try {
            if (devMode) return
            const res = await getUserDetail()
            commit('CHANG_UESRINFO', res.data)
            return res
        } catch (error) {
            console.log('initUser 的报错：', error)
            throw error
        }
    },
    async initRoutes({ dispatch, state }) {
        try {
            dispatch('setPermission', button)
            dispatch('setRoutes', { router: menuPage, otherPage })
            // if (devMode) {
            //     dispatch('setPermission', button)
            //     dispatch('setRoutes', { router: menuPage, otherPage })
            // } else {
            //     const { data } = await getRouterPermission()
            //     dispatch('setPermission', data.button || [])
            //     dispatch('setRoutes', data)
            // }

            // 返回登录成功后前往的页面地址
            return { redirectRoute: '/question/edit' }
        } catch (error) {
            console.log('initRoutes 的报错：', error)
            throw error
        }
    },
    setPermission({ commit }, permission) {
        commit('SET_PERMISSION', permission)
    },
    setRoutes({ commit }, menus) {
        const routes = {
            path: '/',
            name: 'layout',
            component: Layout,
            redirect: '',
            children: [],
        }
        const generateRoute = (item) => ({
            path: transferPascalCase2Kebabcase(item.path),
            name: item.path?.slice(1).replace(/\//g, '.'),
            meta: item.meta,
            component: item.meta.component || (() => import(`@/views${item.path}.vue`)),
        })
        const generateRoutes = (list) => {
            const menuRouter = []
            list.forEach((item) => {
                const children = item.children?.length > 0 ? generateRoutes(item.children) : []
                let route = {
                    ...generateRoute(item),
                    child: children,
                }
                if (item.redirect) route.redirect = item.redirect
                if (item.children?.length === 0) routes.children.push(route)
                menuRouter.push(route)
            })
            return menuRouter
        }
        const menuRouter = generateRoutes(menus.router || [])
        let otherPageRoutes = {
            path: '/more',
            component: Layout,
            children: (menus.otherPage || []).map((item) => {
                const route = generateRoute(item)
                return { ...route, meta: { ...route.meta, activeMenu: transferPascalCase2Kebabcase(route.meta.activeMenu) } }
            }),
        }
        const sideRoutes = routes.children.filter(item => item.meta.inLayoutSide)
        sideRoutes.forEach(item => {
            router.addRoute(item)
        })
        if (otherPageRoutes.children.length > 0) {
            // 如果有详情页的路由则加入
            router.addRoute(otherPageRoutes)
        }
        if (routes.children.length > 0) {
            // 如果有菜单的路由则加入
            routes.redirect = routes.children[0].path
            router.addRoute(routes)
            router.addRoute({
                path: '*',
                redirect: { path: '/404' },
            })

            // 设置页面展示菜单数组
            commit('SET_MENUS', menuRouter)
            commit('SET_HAS_ROUTE', true)
        }
    },
}

export default {
    namespaced: true,
    state,
    mutations,
    actions,
}

const transferPascalCase2Kebabcase = (str) => str && str.replace(/\B([A-Z])/g, '-$1').toLowerCase()

const userApi = () => getPrefix() + process.env.VUE_APP_USER_API_URL // 用户中心 api 地址

//用户相关 - 查询账号信息
export const getUserDetail = () => {
    return request({
        baseURL: userApi(),
        url: `/open/user/tokenDetail`,
        method: 'get',
    })
}

//用户相关 - 获取用户路由权限
export const getRouterPermission = () => {
    return request({
        baseURL: userApi(),
        url: `/open/permission/router`,
        method: 'get',
        params: {
            system_code: store.getters.systemCode,
        },
    })
}
