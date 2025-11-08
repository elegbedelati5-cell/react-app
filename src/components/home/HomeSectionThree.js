
import { useState } from "react";

const HomeSectionThree = () => {
  // let counter = 0;
  const [counter, setCounter] = useState(0)

  // const handleCounter =() => {
    // let newCount = counter + 1
    // setCounter(newCount)
    // };
  
    const handleCounter = () => {
      setCounter(counter + 5)
    }
  return (
    <section className="home-third-section">
      <h3>Here is a counter game for you</h3>
      <p>
        This is a game of counting that automatically increases as you click on
        a button. Enjoy!
      </p>

      <div className="counter-box">
        <div className="counter">{counter}</div>
        <button onClick={handleCounter}>Click</button>
      </div>
    </section>
  );
};

export default HomeSectionThree
