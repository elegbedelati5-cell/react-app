import HomeList from "../components/home/HomeList";
import HomeSectionOne from "../components/home/HomeSectionOne";
import HomeSectionThree from "../components/home/HomeSectionThree";
import HomeSectionTwo from "../components/home/HomeSectionTwo";
import HomeToggleSection from "../components/home/HomeToggleSection";

const HomePage = () => {
     const info =
    "Hi there customers, please be informed that our store would not be open next week (October 10th to 20th, 2025). But we shall be back soon.";
  
    const catactEmail = "info@ourusers.org";

  const greetuser = (name) => {
    console.log("passed function value:", name);
  };

   return (
    <div className="home-main">
      <HomeSectionOne greetuser={greetuser} />
      <HomeSectionTwo
        users="Dear users"
        info={info}
        catactEmail={catactEmail}
      />
      <HomeSectionThree/>
      <HomeList/>
      <HomeToggleSection />
    </div>
  );
}

export default HomePage