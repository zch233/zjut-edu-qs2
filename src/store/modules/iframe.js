import { findIndex } from 'lodash'
const state = () => ({
    iframeList: [],
})
const mutations = {
    ADD_IFRAME_LIST: (state, view) => {
        if (state.iframeList.some((o) => o.name === view.name)) return
        state.iframeList.push({ ...view })
    },
    DEL_IFRAME_LIST: (state, view) => {
        let i = findIndex(state.iframeList, (o) => o.name === view.name)
        i > -1 && state.iframeList.splice(i, 1)
    },
    DEL_OTHERS_IFRAME_LIST: (state, view) => {
        state.iframeList = state.iframeList.filter((v) => {
            return v.meta.affix || v.path === view.path
        })
    },
    DEL_ALL_IFRAME_LIST: (state) => {
        // keep affix tags
        const affixTags = state.iframeList.filter((tag) => tag.meta.affix)
        state.iframeList = affixTags
    },
}
const actions = {}

export default {
    namespaced: true,
    state,
    mutations,
    actions,
}
