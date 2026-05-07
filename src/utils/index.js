export const isCodeMode = () =>
    window.location.href.includes('http://168.100.1.85:30080') ||
    window.location.href.includes('http://192.168.110.65:30080') ||
    window.location.href.includes('http://192.168.6.116:30011') ||
    window.location.href.includes('http://172.16.10.121:30080') ||
    window.location.href.includes('http://192.168.6.116:30021') ||
    window.location.href.includes('https://release.saygoodhealth.com') ||
    window.location.href.includes('https://release.group-ds.com') ||
    window.location.href.includes('https://demo.group-ds.com') ||
    window.location.href.includes('https://apps.g-mpas.com') ||
    window.location.href.includes('localhost') ||
    window.location.href.includes('10.123.234')

export const getPrefix = () =>
    !/^[\d.]+$/.test(window.location.hostname) && process.env.VUE_APP_API_URL_ORIGIN ? process.env.VUE_APP_API_URL_ORIGIN : ''
