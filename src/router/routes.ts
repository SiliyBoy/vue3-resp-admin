// 对外暴露常量配置路由
export const constantRoute = [
    {
        path: '/login',
        // @ts-ignore
        component: () => import('@/views/login/index.vue'),
        name: 'login',
        meta: {
            title: '登录',
            hidden: true,
            icon: 'Hide'
        },
    },
    {
        path: '/',
        // @ts-ignore
        component: () => import('@/layout/index.vue'),
        name: 'layout',
        redirect: '/home',
        children: [
            {
                path: '/home',
                // @ts-ignore
                component: () => import('@/views/home/index.vue'),
                meta: {
                    title: '首页',
                    hidden: false,
                    icon: 'HomeFilled'
                }
            },
        ],
        meta: {
            title: '布局',
            hidden: false,
            icon: 'Hide',
        },
    },
    {
        path: '/404',
        // @ts-ignore
        component: () => import('@/views/404/index.vue'),
        name: '404',
        meta: {
            title: '404',
            hidden: true,
            icon: 'Hide'
        },
    },
    {
        path: '/screen',
        // @ts-ignore
        component: () => import('@/views/screen/index.vue'),
        name: 'Screen',
        meta: {
            title: '数据大屏',
            hidden: false,
            icon: 'DataLine'
        }
    },
]
export const asyncRoute = [
    {
        path: '/acl',
        // @ts-ignore
        component: () => import('@/layout/index.vue'),
        name: 'Acl',
        redirect: '/acl/user',
        meta: {
            title: '权限管理',
            hidden: false,
            icon: "Management"
        },
        children: [
            {
                path: '/acl/user',
                // @ts-ignore
                component: () => import('@/views/aci/user/index.vue'),
                name: 'User',
                meta: {
                    title: '用户管理',
                    hidden: false,
                    icon: "UserFilled"
                }
            },
            {
                path: '/acl/role',
                // @ts-ignore
                component: () => import('@/views/aci/role/index.vue'),
                name: 'Role',
                meta: {
                    title: '角色管理',
                    hidden: false,
                    icon: "User"
                }
            },
            {
                path: '/acl/permission',
                // @ts-ignore
                component: () => import('@/views/aci/permission/index.vue'),
                name: 'Permission',
                meta: {
                    title: '菜单管理',
                    hidden: false,
                    icon: "List"
                }
            }
        ]
    },
    {
        path: '/product',
        // @ts-ignore
        component: () => import('@/layout/index.vue'),
        name: 'Product',
        redirect: '/product/trademark',
        children: [
            {
                path: '/product/trademark',
                // @ts-ignore
                component: () => import('@/views/product/trademark/index.vue'),
                name: 'Trademark',
                meta: {
                    title: '品牌管理',
                    hidden: false,
                    icon: 'Trophy'
                },
            },
            {
                path: '/product/attr',
                // @ts-ignore
                component: () => import('@/views/product/attr/index.vue'),
                name: 'Attr',
                meta: {
                    title: '属性管理',
                    hidden: false,
                    icon: 'TrophyBase'
                },
            },
            {
                path: '/product/spu',
                // @ts-ignore
                component: () => import('@/views/product/spu/index.vue'),
                name: 'Spu',
                meta: {
                    title: 'Spu管理',
                    hidden: false,
                    icon: 'InfoFilled'
                },
            },
            {
                path: '/product/sku',
                // @ts-ignore
                component: () => import('@/views/product/sku/index.vue'),
                name: 'Sku',
                meta: {
                    title: 'Sku管理',
                    hidden: false,
                    icon: 'InfoFilled'
                },
            },
        ],
        meta: {
            title: '商品管理',
            hidden: false,
            icon: 'ShoppingCart',
        }
    }
]
// 输入了错误的导航地址匹配的路径
export const anyRoute = {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
    name: 'Any',
    meta: {
        title: '任意路由',
        hidden: true,
        icon: 'DataLine',
    }
}