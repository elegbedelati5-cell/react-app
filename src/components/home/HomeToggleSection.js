
import { useState } from "react";

const HomeToggleSection = () => {
  const [showFull, setshowFull] = useState(false);

  let content =
    "Do in laughter securing smallest sensible no mr hastened. As perhaps proceed in in brandon of limited unknown greatly. Distrusts fulfilled happiness unwilling as explained of difficult. No landlord of peculiar ladyship attended if contempt ecstatic. Loud wish made on is am as hard. Court so avoid in plate hence. Of received mr breeding concerns peculiar securing landlord. Spot to many it four bred soon well to. Or am promotion in no departure abilities. Whatever landlord yourself at by pleasure of children be.";

  const handleShowFull = () => {
    setshowFull(!showFull);
  };

  return (
    <section className="home-toggle-section">
      <div>
        {showFull === true? content : content.substring(0, 100)}
      </div>
      <button onClick={handleShowFull}>
        {showFull === true ? "Show less" : "Show more"}
      </button>
    </section>
  );
};

export default HomeToggleSection;
