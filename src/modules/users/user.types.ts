import { QueryParams } from "../../common/types/apiResponse";
// TODO seprate each DTOs into own files and class

export interface CreateUserDTO {
  fullName: string;
  username: string;
  password: string;
}

export interface UserResponse {
  id: string;
  username: string;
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
  password?: string;
}
export interface UserLoginDTO {
  username: string;
  password: string;
}
