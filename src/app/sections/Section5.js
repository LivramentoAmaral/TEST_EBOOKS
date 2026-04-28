import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import styled from "styled-components";
import { Colors } from "../utils/colors";
import { Sizes } from "../utils/sizes";

const SectionStyle = styled.section`
  width: 100%;
  position: relative;
  z-index: 9;

  min-height: 60vh;
  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    min-height: fit-content;
  }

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
    align-items: center;

    @media (max-width: ${Sizes.mediaQueryBreak2}) {
      justify-content: center;
      padding-top: 40px;
      padding-bottom: 40px;
    }

    .fontTitle {
      color: white;
      font-size: ${Sizes.bigFontSize3};
      width: 100%;
      text-align: center;

      @media (max-width: ${Sizes.mediaQueryBreak2}) {
        font-size: 2rem;
      }
    }

    .shake > button {
      @media (min-width: ${Sizes.mediaQueryBreak2}) {
        width: 100%;
        display: flex;
        min-height: 40px;
        justify-content: center;
        align-items: center;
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
      padding-top: 40px;
      padding-bottom: 40px;
    }

    & img {
      width: 70%;
      cursor: pointer;
    }
  }
`;

const EuQueroButton = styled.button`
  transition: transform .1s;  
  background-color: ${Colors.yellow};
  color: ${Colors.dark};
  border: none;
  padding: 20px 40px;
  border-radius: 45px;
  width: 30%;
  font-weight: bold;
  text-align: center;
  cursor: pointer;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    width: 100%;
    max-width: 90%;
    padding: 15px 30px;
    font-size: 0.95rem;
  }

  &:hover {
    transform: scale(1.1);
  }
`;

const Section = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const handleNavigarParaDetalhes = () => {
    // Adiciona a coleção completa ao carrinho e vai direto para checkout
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
          <div>Para quem deseja</div>
          <div className="yellow">elevar o nível do</div>
          <div>ministério de música</div>
        </h1>
        <br />
        <br />
        <br />
        <div className="shake">
          <EuQueroButton onClick={handleNavigarParaDetalhes}>
            EU QUERO
          </EuQueroButton>
        </div>
      </div>
      <div className="right">
        <img
          src="imageSection5.webp"
          alt="Cifras para todos os momentos e tempos litúrgicos"
          onClick={handleNavigarParaDetalhes}
        />
      </div>
    </SectionStyle>
  );
};

export default Section;
