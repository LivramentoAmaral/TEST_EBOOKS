import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Sizes } from "../utils/sizes";
import { Colors } from "../utils/colors";

const SectionStyle = styled.section`
  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    padding-top: 0;
  }
  padding-top: 40px;
  width: 100%;
  min-height: 60vh;
  background-image: url("imageSection1.webp");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;

  & .gradientBg {
    width: 100%;
    height: 100vh;
    background: ${Colors.dark};
    background: linear-gradient(90deg, #141414 0%, #14141400 50%);
    position: absolute;
    top: 0;
  }

  & .sectionText {
    position: relative;
    width: 75%;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      width: 95%;
    }

    & .videoContainer {
      display: flex;
      justify-content: center;
      margin-top: 30px;
      margin-bottom: 30px;

      iframe {
        @media (max-width: ${Sizes.mediaQueryBreak1}) {
          width: 100%;
        }

        width: 70%;
        aspect-ratio: 16 / 9;
      }
    }
  }

  & h1 > * {
    font-size: ${Sizes.bigFontSize};
    line-height: 4.3rem;

    @media (max-width: ${Sizes.mediaQueryBreak2}) {
      font-size: ${Sizes.bigFontSize2};
      line-height: 3.4rem;
    }

    @media (max-width: ${Sizes.mediaQueryBreak3}) {
      font-size: ${Sizes.bigFontSize3};
    }

    @media (max-width: ${Sizes.mediaQueryBreak4}) {
      font-size: ${Sizes.bigFontSize4};
    }
  }

  & h2 {
    margin-top: 25px;
  }

  & .moreThan13Ebooks {
    margin-top: 30px;
    font-size: 20px;
    width: 50%;

    @media (max-width: ${Sizes.mediaQueryBreak3}) {
      width: 100%;
    }
  }

  & .counter {
    display: inline-block;
    text-decoration: none;
    color: ${Colors.black};
    transition: transform 0.1s;
    &:hover {
      transform: scale(1.1);
    }

    width: fit-content;
    @media (max-width: ${Sizes.mediaQueryBreak3}) {
      width: 100%;
    }

    position: relative;
    background-color: #ffc10d;
    border-radius: 10px;
    padding-top: 10px;

    padding-left: 10px;
    padding-right: 10px;
    @media (max-width: ${Sizes.mediaQueryBreak3}) {
      padding-left: 0;
      padding-right: 0;
    }

    margin-top: 30px;
    text-align: center;

    & .timeContainer {
      display: flex;
    }

    & .hours {
      flex: 1;
      background-color: #745b13;
      border-radius: 5px;
      box-shadow: 0px 9px 18px -4px rgba(0, 0, 0, 0.62);
      margin: 20px 10px;
    }

    & .number {
      color: white;
      font-size: 35px;
      padding: 10px;
    }

    & .hoursName {
      color: white;
      font-size: 10px;
      font-weight: normal;
      margin-bottom: 10px;
    }
  }
`;

const Section = () => {
  const [hours, setHours] = useState(2);
  const [minutes, setMinutes] = useState(32);
  const [seconds, setSeconds] = useState(12);

  useEffect(() => {
    const interval = setInterval(() => {
      // Update the seconds
      if (seconds > 0) {
        setSeconds((prevSeconds) => prevSeconds - 1);
      } else {
        if (minutes > 0) {
          setSeconds(59);
          setMinutes((prevMinutes) => prevMinutes - 1);
        } else {
          if (hours > 0) {
            setSeconds(59);
            setMinutes(59);
            setHours((prevHours) => prevHours - 1);
          } else {
            clearInterval(interval);
          }
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [seconds, minutes, hours]);

  // função formatTime removida porque não estava sendo utilizada

  return (
    <SectionStyle>
      <div className="gradientBg"></div>
      <div className="sectionText">
        <h1>
          <div className="yellow fontTitle">Cifras católicas</div>
          <div className="white fontTitle">para momentos</div>
          <div className="white fontTitle">
            <span className="yellow">sagrados</span> na igreja
          </div>
        </h1>

        <h2 className="yellow fontTitle">Especial 13 em 1</h2>
        <p className="white moreThan13Ebooks">
          São <span className="yellow">13 e-books!</span> Mais de 500 cifras de
          todos os tempos litúrgicos na palma da sua mão!
        </p>

        {/* Vídeo do youtube no centro */}
        <div className="videoContainer">
          <iframe
            src="https://www.youtube.com/embed/_HjFma8CWHI?si=X5aQTJAeNf4mAxp_&amp;controls=0"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>
      </div>
    </SectionStyle>
  );
};

export default Section;
