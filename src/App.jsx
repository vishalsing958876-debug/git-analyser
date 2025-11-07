import { useState } from 'react';

import { useFavorites } from './context/conten.jsx';
import './App.css';

function App() {
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  const { favorites, addFavorite, removeFavorite } = useFavorites();

  const handleSubmit = async (e) => {
    
    e.preventDefault();
    if (!username) {
      setError('Please enter a username.');
      return;
    }
    setLoading(true);
    setUserData(null);
    setError(null);
    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) {
        throw new Error('User not found!');
      }
      const data = await response.json();
      setUserData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return <>
    <div className="container">
      <h1>GitHub User Analyzer 🚀</h1>
      
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter GitHub username..."
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {/* Result Display Area */}
      <div className="results">
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        
        {userData && (
          <div className="user-card">
            <img src={userData.avatar_url} alt="User Avatar" />
            <h2>{userData.name} (@{userData.login})</h2>
            <p>{userData.bio || 'No bio available.'}</p>
            <ul>
              <li><strong>Followers:</strong> {userData.followers}</li>
              <li><strong>Following:</strong> {userData.following}</li>
              <li><strong>Public Repos:</strong> {userData.public_repos}</li>
            </ul>
            <div className="card-actions">
              <a href={userData.html_url} target="_blank" rel="noopener noreferrer">
                View Profile
              </a>
              {/* 3. Add to Favorite button */}
              <button 
                onClick={() => addFavorite(userData)} 
                className="fav-button"
              >
                Add to Favorites ⭐
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 4. Favorites List Dikhana */}
      {favorites.length > 0 && (
        <div className="favorites-section">
          <h2>Your Favorites</h2>
          <div className="favorites-grid">
            {favorites.map((user) => (
              <div key={user.id} className="favorite-card">
                <img src={user.avatar_url} alt={`${user.login} avatar`} />
                <p>{user.login}</p>
                <button 
                  onClick={() => removeFavorite(user.login)} 
                  className="remove-button"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
 </>; 
}

export default App;