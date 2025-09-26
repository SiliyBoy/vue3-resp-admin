// 请求到的菜单数据类型
export interface MenuItem {
  id: number;
  name: string;
  pid: number;
  code: string;
  toCode: string;
  type: number;
  status: string;
  level: number;
  children: MenuItem[] | null;
  select: boolean;
}

export interface PermissionMenuResponse {
  code: number;
  message: string;
  data: MenuItem[];
  ok: boolean;
}
// save and update menu的请求
export interface SUMenuParams{
    code: string,
    id?: number,
    level: number,
    name: string,
    pid: number,
}