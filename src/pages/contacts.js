import { useState } from "react";

const ContactPage = () => {
  const [email, setemail] = useState();
  const [subject, setsubject] = useState();
  const [body, setbody] = useState();
  const [emailerrors, setemailErrors] = useState();
  const [subjecterrors, setsubjectErrors] = useState();
  const [bodyerrors, setbodyErrors] = useState();

  const handleSubmitForm = () => {
    if (!email) {
      setemailErrors("Email is missing");
    } else {
      setemailErrors();
    }

    if (!subject) {
      setsubjectErrors("Subject is missing");
    } else {
      setsubjectErrors();
    }

    if (!body) {
      setbodyErrors("Body is missing");
    } else {
      setbodyErrors();
    }

    if (email && subject && body) {
      console.log("submitted");
      console.log("email", email);
      console.log("subject", subject);
      console.log("body", body);
    }
  };

  return (
    <div className="flex flex-col w-screen h-full justify-center py-10">
      <div className="w-full lg:w-[700px] mx-auto py-20 px-10 border-2 border-gray-200">
        <h1 className="mb-10">Reach out to us</h1>
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-2">
            <label>Email</label>
            <input
              onChange={(event) => setemail(event.target.value)}
              type="email"
              placeholder="Why are you contacting us?"
            />
            {emailerrors && <div className="error">{emailerrors}</div>}
          </div>

          <div className="flex flex-col gap-2">
            <label>Subject</label>
            <input
              onChange={(event) => setsubject(event.target.value)}
              type="email"
              placeholder="Why are you contacting us?"
            />{" "}
            {subjecterrors ? (
              <div className="error">{subjecterrors}</div>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <label>Body</label>
            <textarea
              onChange={(event) => setbody(event.target.value)}
              rows={7}
            />{" "}
            {bodyerrors ? <div className="error">{bodyerrors}</div> : null}
          </div>

          <button
            onClick={handleSubmitForm}
            className="primary-btn"
            type="submit"
          >
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
