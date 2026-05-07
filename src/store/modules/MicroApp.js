const state = () => ({
    microApp: {},
})
const mutations = {
    SET_MICRO_APP: (state, data) => {
        state.microApp = data
    },
}
const actions = {}

export default {
    namespaced: true,
    state,
    mutations,
    actions,
}
