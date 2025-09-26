import { defineConfig,loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
// 引入svg需要使用的插件
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import path from 'path'
import {viteMockServe} from 'vite-plugin-mock'

// https://vite.dev/config/
export default defineConfig(({command,mode}) => {
    // 包含各种环境对象下对应的变量 传入mode
  let env=loadEnv(mode,process.cwd());
  console.log({
  title: env.VITE_APP_TITLE,
  baseApi: env.VITE_APP_BASE_API,
  serve: env.VITE_SERVE
  });
  return {
    plugins: [vue(),
    createSvgIconsPlugin({
      iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
      symbolId: 'icon-[dir]-[name]',
    }),
    viteMockServe({
      // enable:true
      // @ts-ignore
      localEnabled:command==='serve'
    })
  ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      }
    },
    // scss全局变量的配置
    css: {
      preprocessorOptions: {
        scss: {
          // @ts-ignore
          javascriptEnabled: true,
          additionalData: '@use "@/styles/variable.scss" as *;'
          // 用use代替了import
        },
      },
    },
    // 代理跨域
    server:{
      proxy:{
        [env.VITE_APP_BASE_API]:{
          // 获取数据的服务器地址设置
          target:env.VITE_SERVE,
          // 需要代理跨域
          changeOrigin:true,
          // 路径重写 
          rewrite:(path) =>path.replace(/^\/api/,'')
        }
      }
    }
  }
})
