import { QueryParams } from "../../../common/types/apiResponse";
// TODO seprate each DTOs into own files and class

export interface CreateUserDTO {
  fullName: string;
  username: string;
  password: string;
  email?: string;
  role?: string;
}

export interface UserResponse {
  id: number;
  fullName: string;
  username: string;
  email: string;
  role: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserQueryDto extends QueryParams {
  id: string;
  username: string;
  createdAt: Date |  string;
  updatedAt: Date | string ;
}
export interface UpdateUserDTO {
  username?: string;
  email?: string;
  fullName?: string;
  role?: string;
  active?: boolean;
  password?: string;
  refreshToken?: string | null;
}
export interface UserLoginDTO {
  username: string;
  password: string;
}
