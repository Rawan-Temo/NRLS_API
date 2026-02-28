




const getAllTags = (req: any, res: any) => {
  res.json({ message: "Get all tags" });
};

const createTag = (req: any, res: any) => {
  res.json({ message: "Create a new tag" });
};

const deleteManyTags = (req: any, res: any) => {
  res.json({ message: "Delete many tags" });
};

const getTagById = (req: any, res: any) => {
  res.json({ message: "Get tag by ID" });
};

const updateTag = (req: any, res: any) => {
  res.json({ message: "Update a tag" });
};

export {getAllTags, createTag, deleteManyTags, getTagById, updateTag}