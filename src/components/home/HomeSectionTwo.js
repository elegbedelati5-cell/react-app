

const HomeSectionTwo = ({ info, users, catactEmail }) => {
  return (
    <section className="home-section-two">
      <marquee>
        <p>
          {users}, This is for you. {info}. If you need to reach out to us, send us an email via - {catactEmail}
        </p>
      </marquee>
    </section>
  );
};

export default HomeSectionTwo;
