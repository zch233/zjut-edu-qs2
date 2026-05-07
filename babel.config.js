module.exports = {
    presets: ['@vue/cli-plugin-babel/preset'],
    plugins: [
        [
            'component',
            {
                libraryName: 'gupo-components',
                styleLibraryName: 'theme-chalk',
            },
        ],
    ],
}
