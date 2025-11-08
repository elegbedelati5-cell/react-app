import { useState } from "react";

import { newStories, newsCategories } from "../../utils/data";
const HomeList = () => {
  const [clickedItem, setclickedItem] = useState();
 
  const handleClick = (elementId) => {
    if (clickedItem === elementId) {
      setclickedItem();
    } else {
      setclickedItem(elementId);
    }
  };

  return (
    <div
      className="home-list"
      style={{
        //  background: "#ff0000",
       // padding: "20px 30px",
        //borderRadius: "20px",
       // boxShadow: "3px 5px 4px #0ff",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>News for you</h1>
        <div style={{ display: "flex", gap: "20px" }}>
          {newsCategories.map((category, i) => (
            <div key={i}>{category}</div>
          ))}
          <div></div>
        </div>
      </div>
      <div className="news-row">
        {newStories.map((element) => (
          <div className="news-card" key={element.id}>
            <img src={element.coverImage} alt="" />
            <h1 className="title">{element.title}</h1>
            <p className="author">Author: {element.author}</p>
            <div>
              {clickedItem === element.id
                ? element.content
                : element.content.substring(0, 30)}
              ...
            </div>
            <button onClick={() => handleClick(element.id)}>Click</button>
          </div>
        ))}
      </div>
    </div>
  );
};
export default HomeList;
