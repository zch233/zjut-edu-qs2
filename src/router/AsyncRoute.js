const asyncRoutes = {
    questionList: {
        path: '/questionList',
        name: 'questionList',
        component: () => import('@/views/question/index.vue'),
    },
    questionCenter: {
        path: '/questionCenter',
        name: 'questionCenter',
        component: () => import('@/views/question/create.vue'),
    },
    resultMain: {
        path: '/resultMain',
        name: 'resultMain',
        component: () => import('@/views/question/resultMain.vue'),
    },
    fillIn: {
        path: '/fillIn',
        name: 'fillIn',
        component: () => import('@/views/question/fillIn.vue'),
    },
    test1: {
        path: '/test1',
        name: 'test1',
        component: () => import('@/views/testViews/TestOne.vue'),
    },
    test2: {
        path: '/test2',
        name: 'test2',
        component: () => import('@/views/testViews/TestTwo.vue'),
    },
    test3: {
        path: '/test3',
        name: 'test3',
        component: () => import('@/views/testViews/TestThree.vue'),
    },
    test4: {
        path: '/test4',
        name: 'test4',
        component: () => import('@/views/testViews/TestFour.vue'),
    },
    test5: {
        path: '/test5',
        name: 'test5',
        component: () => import('@/views/testViews/TestFive.vue'),
    },
}
export default asyncRoutes
