// 调用后返回用户的信息
function createUserList() {
    return [
        {
            userId: 1,
            // avatar
            username: 'admin',
            password: '111111',
            desc: '平台管理员',
            roles: ['平台管理员'],
            buttons: ['cuser.detail'],
            routes: ['home'],
            token: 'Admin Token'
        },
        {
            userId: 2,
            // avatar
            username: 'system',
            password: '111111',
            desc: '系统管理员',
            roles: ['系统管理员'],
            buttons: ['cuser.detail', 'cuser.user'],
            routes: ['home'],
            token: 'system Token'
        },
    ]
}
// 对外暴露一个数组，数组里面包含两个接口
// 登录的假接口
// 获取用户信息的假的接口
export default [
    // 用户登录的接口
    {
        url: '/api/user/login',
        method: 'post',
        // body：请求体
        response: ({ body }) => {
            const { username, password } = body;
            //@ts-ignore
            const checkUser = createUserList().find(
                (item) => item.username === username && item.password === password
            )
            // @ts-ignore
            if (!checkUser) {
                return { code: 201 ,data: {message:'获取用户信息失败'}}
            }
            const { token } = checkUser
            return { code: 200, data: { token } }
        }
    },
    {
        url: '/api/user/info',
        method: 'get',
        // body：请求体
        response: (request) => {
            // @ts-ignore
            const token = request.headers.token;
            //@ts-ignore
            // 相当于比对数据库里的数据
            const checkUser = createUserList().find(
                (item) => item.token === token
            )
            // @ts-ignore
            if (!checkUser) {
                return { code: 201 ,data: {message:'获取token失败'}}
            }
            return { code: 200, data: { checkUser } }
        },
    }
]