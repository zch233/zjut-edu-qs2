<template>
    <div id="app">
        <router-view />
    </div>
</template>
<script>
export default {
    name: 'App',
    mounted () {
        if (window.__MICRO_APP_ENVIRONMENT__) {
            const getStyle = window.getComputedStyle;
            // @ts-ignore
            window.getComputedStyle = (element, property) => {
                if (!element || element.nodeType === 9) return {};
                return getStyle(element, property);
            };
        }
    }
}
</script>
