import React, {useLayoutEffect} from "react";
import Accordion from "./Accordion";
import illustration__box from "../../assets/FaqImages/illustration-box-desktop.svg";
import illustration__woman_desktop from "../../assets/FaqImages/illustration-woman-online-desktop.svg";
import illustration__woman_mobile from "../../assets/FaqImages/illustration-woman-online-mobile.svg";
import "../scss/main.scss";

const questionsAnswers = [
  {
    question: "How to use?",
    answer:
      "Apply alone or over your favorite lipstick for a glossy fuller lips./n -Apply and build in swipes to get more pigmented.",
  },
  {
    question: "Exchange and return policy:",
    answer:
      "Refund and exchange are not available unless you received a wrong order.",
  },
];

const Faq = () => {

  useLayoutEffect(() => {
    document.body.style.backgroundColor = "#FFC4E8"
});

  return (
    <div className="container my-10 mx-auto ">
      <div className="component py-10 ">
        <div className="illustration ">
          <img
            src={illustration__box}
            alt="illustration with box"
            className="illustration__box"
          />

          <img
            className="illustration__woman-desktop"
            src={illustration__woman_desktop}
            alt="illustration with woman"
          />
          <img
            className="illustration__woman-mobile"
            src={illustration__woman_mobile}
            alt="illustration with woman"
          />
        </div>
        <Accordion questionsAnswers={questionsAnswers} />
      </div>
      <div className="attribution mb-10">
        <a
          target="_blank"
          rel="noreferrer"
        >
        </a>
      </div>
    </div>
  );
};

export default Faq;
