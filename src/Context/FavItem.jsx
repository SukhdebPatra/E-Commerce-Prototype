import React, { createContext, useContext, useState } from 'react'

const FavContext = createContext()

export default function FavItem({ children }) {
    const [favItems, setFavItems] = useState([])

    const addtoFav = (item) => {
        setFavItems((pre) => [...pre, item])
        alert('Item is added to Fav')
    }

    const removeFromFav = (id) => {
        setFavItems((pre) => pre.filter(item => item.id !== id))
    }
    return (
        <FavContext.Provider value={{ addtoFav, favItems, removeFromFav }}>
            {children}
        </FavContext.Provider>
    )
}

export const useFavItems = () => useContext(FavContext)