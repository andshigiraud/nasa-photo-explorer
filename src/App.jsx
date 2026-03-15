import { useState } from 'react';
import './App.css';
import Photo from './component/Photo';

const ACCESS_KEY = import.meta.env.VITE_APP_ACCESS_KEY;
function App() {
  const [currentPhoto, setCurrentPhoto] = useState(null);
  const [history, setHistory] = useState([]);
  const [banList, setBanList] = useState([]);

  const addToBanList = (attribute) => {
    if (attribute && !banList.includes(attribute)) {
      setBanList((prev) => [...prev, attribute]);
    }
  };
  const removeFromBanList = (attributeToRemove) => {
  setBanList((prevList) => prevList.filter(item => item !== attributeToRemove));
};

  const fetchNasaData = async () => {
    const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${ACCESS_KEY}&count=1`);
    const data = await response.json();
     
    const newPhoto = data[0];

    const isBanned = banList.some(bannedItem => 
      newPhoto.title.includes(bannedItem) || 
      newPhoto.date.includes(bannedItem) ||
      (newPhoto.copyright && newPhoto.copyright.includes(bannedItem))
    );
    if (isBanned){
      console.log("Banned content detected, skipping...");
      fetchNasaData();
    } else{
    setCurrentPhoto(newPhoto);
    setHistory((prevHistory) => [...prevHistory, newPhoto]);
    }
  };

  return (
    <div className='app-layout'>

      <aside className='seen-already'>
          <h1>What Have you seen so far?</h1>
          <div className="history-container">
            {history.length > 0 ? (
              history.map((item, index) => (
                <div key={index} className="history-item">
                  <img src={item.url} alt={item.title} width="100px" />
                  <p>{item.title}</p>
                </div>
              ))
            ) : (
              <p>You haven't discovered anything yet!</p>
        )}
  </div>
      </aside>

      <main className='main-content'>
        <h1>Welcome to the Nasa API App</h1>
        <h2>Discover the different space that exist</h2>
        <h3>🚀🪐🌕🌑☄️🛸👨‍🚀</h3>

        {currentPhoto && 

        <Photo 
            data={currentPhoto} 
            onAttributeClick = {addToBanList}
  
        />}

        <button className='discover-button' onClick={fetchNasaData}>
          Discover!
        </button>
      </main>

      <aside className='ban-list'>
          <h1>Ban List</h1>
          <h2>Select an attribute in your listing to ban it</h2>
          <div className="banned-buttons-container">
            {banList.map((item, i) => (
              <button 
                key={i} 
                className="banned-item" 
                onClick={() => removeFromBanList(item)} // Add this line!
              >
                {item}
              </button>
          ))}
    </div> 
      </aside>
      
    </div>
  )
}

export default App
