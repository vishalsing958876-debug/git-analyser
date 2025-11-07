import React, { createContext, useState, useEffect, useContext } from 'react';


const FavoritesContext = createContext();


export const useFavorites = () => {
  return useContext(FavoritesContext);
};


export const FavoritesProvider = ({ children }) => {

  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('github-favorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });


  useEffect(() => {
    localStorage.setItem('github-favorites', JSON.stringify(favorites));
  }, [favorites]);


  const addFavorite = (user) => {

    if (!favorites.find(fav => fav.login === user.login)) {
      setFavorites(prevFavorites => [...prevFavorites, user]);
      alert(`${user.login} added to favorites!`);
    } else {
      alert(`${user.login} is already in favorites.`);
    }
  };


  const removeFavorite = (login) => {
    setFavorites(prevFavorites => prevFavorites.filter(user => user.login !== login));
  };


  const value = {
    favorites,
    addFavorite,
    removeFavorite,
  };

  return <>
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  </>
};