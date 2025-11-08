import { useState } from "react";
import {
  errorNotification,
  infoNotification,
  successNotification,
} from "../utils/helpers";
import { useNavigate } from "react-router-dom";

const AddBlogPage = () => {
  const [title, settitle] = useState();
  const [userId, setuserId] = useState();
  const [body, setbody] = useState();
  const [isSubmitting, setSubmitting] = useState(false);

  const hisrory = useNavigate();

  const url = "https://jsonplaceholder.typicode.com/posts";

  const handleSubmitForm = async () => {
    setSubmitting(true);

    if (title && userId && body) {
      const payload = { title, userId, body };
      console.log("payload", payload);

      const response = await fetch(url, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      if (response.status.toString().includes("20")) {
        successNotification("successfully added a new post");
        const responseData = await response.json();
        console.log("response", responseData);
        
        setTimeout ( () => {
           hisrory("/blog")
        }, 3000)

      } else {
        errorNotification("Sorry, something went wrong");
      }
    } else {
      infoNotification("one or more fields are missing");
    }
    setSubmitting(false);
  };

  return (
    <div className="w-screen h-full flex flex-col justify-center">
      <div className="w-full lg:w-[700px] mx-auto py-10 px-10 ">
        <h1 className="mb-10">Add a New Blog Post</h1>

        <div className="flex flex-col gap-7">
          <input
            onChange={(event) => settitle(event.target.value)}
            type="text"
            placeholder="Post title"
            required
          />

          <input
            onChange={(event) => setuserId(event.target.value)}
            type="text"
            placeholder="User id"
            required
          />

          <textarea
            onChange={(event) => setbody(event.target.value)}
            rows={7}
            placeholder="Post content body"
            required
          />

          <button
            onClick={isSubmitting === true ? null : handleSubmitForm}
            className={`primary-btn ${isSubmitting && "opacity-60"}`}
            type="submit"
          >
            {isSubmitting === true ? "Submitting..." : "Add Post"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddBlogPage;
