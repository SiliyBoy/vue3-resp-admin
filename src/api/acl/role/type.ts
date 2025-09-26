export interface RoleRecord {
  createTime: string;
  updateTime: string;
  id: number;
  roleName: string;
  remark: string;
}

export interface RoleData {
  records: RoleRecord[];
  total: number;
  size: number;
  current: number;
  pages: number;
  searchCount: boolean;
}

export interface reqRoleResponse {
  code: number;
  message: string;
  data: RoleData;
  ok: boolean;
}
// 权限树状列表
export interface PermissionTreeNode {
  id: number;
  name: string;
  pid: number;
  code: string;
  toCode: string;
  type: number;
  status: string;
  level: number;
  children: PermissionTreeNode[] | null;
  select: boolean;
}
export interface PermissionListResponse {
  code: number;
  message: string;
  data: PermissionTreeNode[];
  ok: boolean;
}