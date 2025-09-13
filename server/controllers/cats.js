import Cat from '../models/CatModel.js'

export const getCats = async (req, res, next) => {
  try {
    const cats = await Cat.find({})

    res.status(200).json(cats)
  } catch (err) {
    next(err)
  }
}