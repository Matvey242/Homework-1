import axios from 'axios'

export const getCats = async (AllCats) => {
    const res = await axios.get('http://localhost:3000/cats')
    AllCats(res.data)
}

export const getDogs = async (AllDogs) => {
    const res = await axios.get('http://localhost:3000/dogs')
    AllDogs(res.data)
}