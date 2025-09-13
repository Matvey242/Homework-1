import styles from './main.module.css'
import { useState, useRef } from 'react'
import cn from 'classnames'
import axios from 'axios'

function Main () {
    const [catActive, setCatActive] = useState(false)
    const [dogActive, setDogActive] = useState(false)
    const [cats, AllCats] = useState([])
    const [dogs, AllDogs] = useState([])

    const categoryText = useRef(null)
    
    const switchCat = () => {
        setCatActive(true)
        setDogActive(false)
        categoryText.current.textContent = 'Выбрана категория: коты'
        getCats()
    }

    const switchDog = () => {
        setCatActive(false)
        setDogActive(true)
        categoryText.current.textContent = 'Выбрана категория: собаки'
        getDogs()
    }

    const getCats = async () => {
        const res = await axios.get('http://localhost:3000/cats')
        AllCats(res.data)
    }

    const getDogs = async () => {
        const res = await axios.get('http://localhost:3000/dogs')
        AllDogs(res.data)
    }

    const catDiv = cn(styles['catDiv'], {
        [styles.active]: catActive
    })

    const dogDiv = cn(styles['dogDiv'], {
        [styles.active]: dogActive
    })

    return (
        <div className={styles["container"]}>
            <div className={styles["div1"]}>
                <div className={styles["div"]}>
                    <div onClick={switchCat} className={catDiv}>Коты</div>
                    <div onClick={switchDog} className={dogDiv}>Собаки</div>
                    </div>
            </div>
            <div className={styles["div2"]}>
                <div className={styles["div2-1"]}>
                    <span className={styles['span']} ref={categoryText}>Выберите категорию</span>
                </div>
                <div className={styles["div2-2"]}>
                    <ul className={styles['list']}>
                        {catActive ? (
                            cats.map(cat => (
                                <li key={cat._id}>
                                    <div className={styles['Li']}>
                                        <div className={styles["li1"]}>{cat.name}</div>
                                        <div className={styles["li2"]}>{cat.description}</div>
                                    </div>
                                </li>
                            ))
                        ) : ''}
                        {dogActive ? (
                            dogs.map(dog => (
                                <li key={dog._id}>
                                    <div className={styles['Li']}>
                                        <div className={styles["li1"]}>{dog.name}</div>
                                        <div className={styles["li2"]}>{dog.description}</div>
                                    </div>
                                </li>
                            ))
                        ) : ''}
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Main