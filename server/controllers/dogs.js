import Dog from '../models/DogModel.js'

export const getDogs = async (req, res, next) => {
  try {
    const dogs = await Dog.find({})

    res.status(200).json(dogs)
  } catch (err) {
    next(err)
  }
}