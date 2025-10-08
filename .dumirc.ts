import { defineConfig } from 'dumi';

export default defineConfig({
  themeConfig: {
    name: 'Monaco Editor',
    logo: false,
    nav: [
      { title: '指南', link: '/guide' },
      { title: 'React', link: '/react' },
      { title: 'Vue', link: '/vue' },
      { title: 'API', link: '/api' },
      { title: 'GitHub', link: 'https://github.com/yourusername/monaco-editor-wrapper' },
    ],
    socialLinks: {
      github: 'https://github.com/yourusername/monaco-editor-wrapper',
    },
    footer: 'Monaco Editor Wrapper | Copyright © 2025',
  },
  outputPath: 'docs-dist',
  resolve: {
    docDirs: ['docs'],
    atomDirs: [
      { type: 'component', dir: 'packages/react/src' },
      { type: 'component', dir: 'packages/vue/src' },
    ],
  },
  alias: {
    '@monaco-editor-wrapper/core': '/Users/lillian/Documents/lillian-monaco-editor/packages/core/src',
    '@monaco-editor-wrapper/react': '/Users/lillian/Documents/lillian-monaco-editor/packages/react/src',
    '@monaco-editor-wrapper/vue': '/Users/lillian/Documents/lillian-monaco-editor/packages/vue/src',
  },
});
