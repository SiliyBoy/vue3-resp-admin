export interface User {
    createTime?: string;
    updateTime?: string;
    // 以是否存在id判断是更新还是添加
    id?: number;
    username?: string;
    roleName?: string;
    password?: string; // Optional since it might not always be needed
    name?: string;
    phone?: string;
}
export type userRecords=User[];
export interface UserData {
    records: userRecords;
    total: number;
    size: number;
    current: number;
    pages: number;
}
export interface getUserResponse {
    code: number;
    message: string;
    data: UserData;
    ok: boolean;
}

// 公司角色ts类型
export interface Role {
  createTime?: string;
  updateTime?: string;
  id?: number;
  roleName: string;
  remark?: string;
}

// data 字段的类型
export interface RoleResponseData {
  assignRoles: Role[];
  allRolesList: Role[];
}

// 完整的响应体类型
export interface AllRoleApiResponse {
  code: number;
  message: string;
  data: RoleResponseData;
  ok: boolean;
}
// 为角色分配职位请求，所传送的参数类型
export interface AssignRoleData{
  roleIdList: number[],
  userId: number,
}