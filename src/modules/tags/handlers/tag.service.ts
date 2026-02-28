import { Request } from "express";
import { tagRepository } from "./tag.repository";
import { CreateTagDTO, TagQueryDto, UpdateTagDTO } from "../types/tag.types";

export const TagService = {
  getAllTags: (query: TagQueryDto) => {
    return tagRepository.getAll(query);
  },
  createTag: (data: CreateTagDTO) => {
    return tagRepository.create(data);
  },
  getTagById: (id: any) => {
    return tagRepository.getById(id);
  },

  updateTag: (data: UpdateTagDTO, id: any) => {
    return tagRepository.update(data, id);
  },
  deleteManyTags: (ids: any[]) => {
    return tagRepository.deleteMany(ids);
  },
};
