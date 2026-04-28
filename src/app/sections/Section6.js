import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import styled from 'styled-components'
import { Colors } from '../utils/colors'
import { Sizes } from '../utils/sizes'

const SectionStyle = styled.section`
  width: 100%;
  min-height: 70vh;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    min-height: fit-content;
  }

  background-color: ${ Colors.dark };
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    padding-bottom: 50px;
  }

  & h2 {
    margin-top: 50px;
    margin-bottom: 25px;
    font-weight: normal;
    
    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: ${Sizes.bigFontSize4};
      margin-top: 20px;
    }

    font-size: ${ Sizes.bigFontSize };
  }
`;

const Button = styled.a`
  width: 480px;
  padding: 35px;
  font-size: 1.3rem;
  margin: 30px 0;
  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    width: 90%;
    padding: 3%;
    font-size: 1.4rem;
    margin: 3% 0;
  }

  background-color: ${ Colors.dark };
  border: solid 1px ${ Colors.yellow };
  border-radius: 50px;
  color: ${ Colors.yellow };
  text-decoration: none;
  text-align: center;

  &:hover {
    background-color: ${ Colors.yellow };
    color: ${ Colors.dark };
  }
`;

const ButtonChannel = styled(Button)`
  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    width: 90%;
    padding: 3%;
    font-size: 1.4rem;
    margin: 3% 0;
  }
  text-decoration: underline;
  background-color: ${ Colors.dark };
  color: white;
  text-align: center;
  font-weight: bold;
  font-size: 1.2rem;
  width: 480px;
  padding: 20px;
  margin: 30px 0;
`;

const ComprarContainer = styled.button`
  position: fixed;
  right: 12px;
  bottom: 12px;
  z-index: 99;
  background: linear-gradient(135deg, ${Colors.dark} 0%, #1a1a1a 100%);
  border: 2px solid ${Colors.yellow};
  border-radius: 16px;
  padding: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 8px 30px rgba(255, 193, 13, 0.5);
  cursor: pointer;
  transition: all 0.3s ease;
  animation: shake 2s ease-in-out infinite;

  @keyframes shake {
    0%, 100% {
      transform: translateX(0) rotate(0deg);
    }
    10%, 30%, 50%, 70%, 90% {
      transform: translateX(-3px) rotate(-1deg);
    }
    20%, 40%, 60%, 80% {
      transform: translateX(3px) rotate(1deg);
    }
  }

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    right: 8px;
    left: 8px;
    bottom: 8px;
    padding: 8px;
    gap: 8px;
    border-radius: 12px;
    border-width: 2px;
  }

  &:hover {
    animation: none;
    transform: scale(1.02) translateY(-3px);
    box-shadow: 0 8px 18px rgba(255, 193, 13, 0.06);
  }
`;

const ComprarImage = styled.div`
  width: 56px;
  height: 56px;
  background-image: url('image.png');
  background-size: cover;
  background-position: center;
  border-radius: 12px;
  flex-shrink: 0;
  border: 1px solid ${Colors.yellow};

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    width: 44px;
    height: 44px;
    border-radius: 8px;
    border-width: 1px;
  }
`;

const ComprarInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  color: ${Colors.white};
  flex: 1;
  min-width: 0;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    gap: 2px;
  }
`;

const ComprarTitle = styled.span`
  font-size: 0.95rem;
  font-weight: 700;
  color: ${Colors.yellow};
  text-transform: uppercase;
  letter-spacing: 1px;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    font-size: 0.75rem;
    letter-spacing: 0.5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const PriceWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    gap: 6px;
    flex-wrap: wrap;
  }
`;

const OldPrice = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
  opacity: 0.6;
  text-decoration: line-through;
  color: #ff6b6b;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    font-size: 0.7rem;
  }
`;

const NewPrice = styled.span`
  font-size: 1rem;
  font-weight: 900;
  color: ${Colors.yellow};

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    font-size: 0.95rem;
  }
`;

const ComprarButton = styled.div`
  transition: all .3s ease;
  background-color: ${Colors.yellow};
  color: ${Colors.dark};
  font-weight: 900;
  font-size: 1rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  border-radius: 30px;
  padding: 8px 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  box-shadow: 0 4px 15px rgba(255, 193, 13, 0.4);
  border: none;
  white-space: nowrap;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    padding: 6px 12px;
    font-size: 0.7rem;
    letter-spacing: 0.5px;
    border-radius: 16px;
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
        <h2 className='fontTitle yellow copy-text'>Benefícios</h2>

  <Button target="_blank" rel="noreferrer">Cifras simplificadas</Button>
  <Button target="_blank" rel="noreferrer">Cifras corretas em cima das letras</Button>
  <Button target="_blank" rel="noreferrer">Indicação rítmica em cada música</Button>
  <Button target="_blank" rel="noreferrer">Dicionário de acordes</Button>
  <Button target="_blank" rel="noreferrer">Músicas sem pestana</Button>
  <ButtonChannel href="https://www.youtube.com/violaocatolico" target="_blank" rel="noreferrer">Vídeo aula de todas as músicas em nosso canal do YouTube</ButtonChannel>
        
        <ComprarContainer 
          onClick={handleComprar}
        >
          <ComprarImage />
          <ComprarInfo>
            <ComprarTitle>Coleção Completa</ComprarTitle>
            <PriceWrapper>
              <OldPrice>De R$ 149,90</OldPrice>
              <NewPrice>R$ 79,90</NewPrice>
            </PriceWrapper>
          </ComprarInfo>
          <ComprarButton>
            COMPRAR AGORA
          </ComprarButton>
        </ComprarContainer>
       </SectionStyle>
  );
}

export default Section;
