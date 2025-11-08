

const HomeSectionOne = ({greetuser}) => {
     greetuser("testing the waters");   

  return (
    <div className="home-section-one">
        <img src="/imgs/download.jpeg" alt="" style={{height:"200px", borderRadius:"20px"}}/>
      <div className="home-card">
      <h1>What are you up to today, Dev?</h1>
      <p>
        Global Triumph Foundation, a leading global analytical company providing
        ratings, research and insight driven Market Research company. We are
        also the foremost provider of high-end research to the world's largest
        leading industry. With sustainable competitive advantage arising from
        our strong brand, unmatched
      </p>
      <p>
        credibility, market leadership across businesses, and large customer
        base, we deliver analysis, opinions, and solutions that make markets
        function better.
      </p>
      </div>
    </div>
  );
};

export default HomeSectionOne;
