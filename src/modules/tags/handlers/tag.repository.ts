import { Request } from "express";
import { PrismaAPIFeatures } from "../../../common/utils/apiFeatures";
import { User } from "../../../generated/prisma/client";
import {
  UserFindManyArgs,
  UserWhereInput,
} from "../../../generated/prisma/models";
import { prisma } from "../../../prisma/client";
import { CreateTagDTO, TagQueryDto, UpdateTagDTO } from "../types/tag.types";

export const tagRepository = {
  getAll: async (query: TagQueryDto) => {
    const features = new PrismaAPIFeatures("tag", query, {
    })
      .filter()
      .sort()
      .limitFields()
      .paginate();

    const rows = await features.findMany();

    const count = await features.count();

    return { rows, count };
  },
  create: (data: CreateTagDTO) =>
    prisma.tag.create({
      data,
    }),
  getById: (id: any) =>
    prisma.tag.findUnique({
      where: {
        id,
      },
     
    }),
  update: (data: UpdateTagDTO, id: any) =>
    prisma.tag.update({
      where: {
        id,
      },
      data,
    }),
  deleteMany: (ids: any[]) =>
    prisma.tag.deleteMany({
      where: {
        id: { in: ids },
      },
    }),

};
