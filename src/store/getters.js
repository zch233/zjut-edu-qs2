import { get } from 'lodash'
const getters = {
    token: (state) => get(state, 'user.token', ''),
    authCode: (state) => get(state, 'user.authCode', ''),
    sidebar: (state) => state.app.sidebar,
    sidebarType: (state) => state.app.sidebarType,
    menuList: (state) => state.permission.menuList,
    hasRoute: (state) => state.permission.hasRoute,
    visitedViews: (state) => state.tagsView.visitedViews,
    cachedViews: (state) => state.tagsView.cachedViews,
    userInfo: (state) => state.user.userInfo,
    code: (state) => state.user.code,
    fillInToken: (state) => state.user.fillInToken,
    resultId: (state) => state.user.resultId,
    systemCode: (state) => state.user.systemCode,
    orgId: (state) => state.user.orgId,
    permission: (state) => state.permission.permission,
    updateKey: (state) => state.validate.updateKey
}
export default getters
