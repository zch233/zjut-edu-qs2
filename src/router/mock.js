export const menuPage = [
    {
        path: '/question/index',
        meta: {
            icon: '',
            title: '问卷列表',
        },
        children: [],
    },
    {
        path: '/question/create',
        // name: 'questionCenter',
        meta: {
            icon: '',
            title: '问卷中心',
        },
        children: [],
    },
    {
        path: '/question/edit',
        // name: 'questionCenter',
        meta: {
            icon: '',
            title: '问卷编辑',
            component: () => import(`@/views/question/create`),
            inLayoutSide: true
        },
        children: [],
    },
]

export const otherPage = [
    {
        path: '/Home/RiskGroups',
        meta: {
            activeMenu: '/home',
            title: '风险人群',
        },
    },
    {
        path: '/question/fillIn',
        meta: {
            activeMenu: '/home',
            title: '填报',
        },
    },
    {
        path: '/question/fillIn2',
        meta: {
            activeMenu: '/home',
            title: '填报',
        },
    },

    {
        path: '/question/fillInByL',
        meta: {
            activeMenu: '/home',
            title: '量表填报',
        },
    },
    {
        path: '/question/fillInByMobile',
        meta: {
            activeMenu: '/home',
            title: '移动填报',
        },
    },
    {
        path: '/question/preview',
        name: 'preview',
        meta: {
            activeMenu: '/home',
            title: '预览',
        },
    },
    {
        path: '/question/resultMain',
        meta: {
            activeMenu: '/home',
            title: '结果页',
        },
    },
    {
        path: '/question/resultMain2',
        meta: {
            activeMenu: '/home',
            title: '结果页',
        },
    },
]

export const button = ['home.edit']
