import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import styled from "styled-components";
import { RoundedYellowEuQueroButton } from "./Components";
import { Colors } from "../utils/colors";
import { Sizes } from "../utils/sizes";

const SectionStyle = styled.section`
  width: 100%;
  min-height: 60vh;
  background-color: ${Colors.dark};
  display: flex;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    flex-direction: column;
  }

  & .left {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-left: 8%;
    padding-right: 8%;
    text-align: center;

    @media (max-width: ${Sizes.mediaQueryBreak2}) {
      justify-content: center;
    }

    .fontTitle {
      color: white;
      font-size: ${Sizes.bigFontSize4};
      width: 100%;

      @media (max-width: ${Sizes.mediaQueryBreak2}) {
        width: 90%;
      }
    }

    p {
      margin-top: 20px;
      font-size: 20px;
      color: white;
    }

    & .shake {
      margin-top: 30px;
    }

    @media (max-width: ${Sizes.mediaQueryBreak2}) {
      & .shake {
        display: flex;
        margin-top: 40px;
        margin-bottom: 40px;
        justify-content: center;
      }
    }
  }

  & .right {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;

    margin-top: 30px;
    @media (max-width: ${Sizes.mediaQueryBreak2}) {
      margin-top: 0;
      margin-bottom: 30px;
    }

    & img {
      width: 70%;
    }
  }
`;

const Section = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const handleComprar = () => {
    dispatch(addToCart({
      id: 'colecao-completa-13-1',
      title: 'COLEÇÃO COMPLETA: 13 EM 1',
      price: 7990,
      category: 'Coleções',
    }));

    navigate('/checkout');
  };

  return (
    <SectionStyle>
      <div className="left">
        <h1 className="fontTitle">
          Através da música os momentos na igreja podem ganhar outro patamar.
        </h1>
        <p>
          Seja responsável por esta mudança, aprenda a tocar em todas as
          situações, em todos os tempos litúrgicos, em todos os momentos da
          Santa Missa! Aproveita a oportunidade única de levar todos os meus
          e-books pela metade do preço!
        </p>

        <div className="shake">
          <RoundedYellowEuQueroButton
            className="element"
            onClick={handleComprar}
          >
            Quero garantir o meu
          </RoundedYellowEuQueroButton>
        </div>
      </div>
      <div className="right">
        <img
          src="hostia.png"
          alt="Cifras para todos os momentos e tempos litúrgicos"
        />
      </div>
    </SectionStyle>
  );
};

export default Section;
