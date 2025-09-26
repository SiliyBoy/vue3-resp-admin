if(!/pnpm/.test(process.env.npm_execpath || '')){
    console.log("使用正确的包管理工具")
   process.exit(1) 
}