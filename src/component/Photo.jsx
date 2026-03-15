const Photo = ( {data, onAttributeClick} ) =>{
    return (
    <div className="photo-display">
      <h2>{data.title}</h2>
      
      <div className="attribute-container">
        <button className="attr-button" onClick={() => onAttributeClick(data.date)}>
          {data.date}
        </button>
        {data.copyright && (
          <button className="attr-button" onClick={() => onAttributeClick(data.copyright.trim())}>
            {data.copyright.trim()}
          </button>
        )}
        <button className="attr-button" onClick={() => onAttributeClick(data.media_type)}>
          {data.media_type}
        </button>
      </div>

      <img src={data.url} alt={data.title} className="main-nasa-image" />
    </div>
  );
};

export default Photo;