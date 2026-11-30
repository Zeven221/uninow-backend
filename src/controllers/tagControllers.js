import { Tag } from '../models/tag.js';

export const getAllTags = async (req, res) => {
  const tags = await Tag.find();
  res.status(200).json(tags);
};

export const getTagById = async (req, res) => {
  const tag = await Tag.findById(req.params.tagId);
  if (!tag) {
    return res.status(404).json({ message: 'Tag not found' });
  }
  res.status(200).json(tag);
};

export const createTag = async (req, res) => {
  const tag = await Tag.create(req.body);
  res.status(201).json(tag);
};

export const updateTag = async (req, res) => {
  const tag = await Tag.findByIdAndUpdate(req.params.tagId, req.body, {
    new: true,
    runValidators: true,
  });
  if (!tag) {
    return res.status(404).json({ message: 'Tag not found' });
  }
  res.status(200).json(tag);
};

export const deleteTag = async (req, res) => {
  const tag = await Tag.findByIdAndDelete(req.params.tagId);
  if (!tag) {
    return res.status(404).json({ message: 'Tag not found' });
  }
  res.status(204).send();
};
