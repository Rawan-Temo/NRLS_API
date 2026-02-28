import { QueryParams } from "../../../common/types/apiResponse";
// TODO seprate each DTOs into own files and class

export interface CreateTagDTO {
  nameAr: string;
  nameKu: string;
  nameEn: string;
  slug: string;
 
}

export interface TagResponse {
  nameAr: string;
  nameKu: string;
  nameEn: string;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TagQueryDto extends QueryParams {
  nameAr: string;
  nameKu: string;
  nameEn: string;
  slug: string;
  createdAt: Date |  string;
  updatedAt: Date | string ;
}
export interface UpdateTagDTO {
   nameAr?: string;
   nameKu?: string;
   nameEn?: string;
  slug?: string;
}
