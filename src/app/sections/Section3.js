import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components'
import { Colors } from '../utils/colors'
import { Sizes } from '../utils/sizes'

// Mapeamento de ebooks sincronizado com a loja (ShopPage.js)
const ebooks = [

  {
    id: 'cifras-advento',
    title: 'Cifras de Músicas - Advento',
    author: 'Viola Católica',
    description: 'Cifras especiais para o período do Advento.',
    price: 1199,
    image: 'musicasAdvento.png',
    category: 'Litúrgico',
  },
  {
    id: 'cifras-natal',
    title: 'Cifras de Músicas - Natal',
    author: 'Viola Católica',
    description: 'Cifras natalinas e cantos de Natal para viola.',
    price: 1199,
    image: 'musicasNatal.png',
    category: 'Litúrgico',
  },
  {
    id: 'cifras-quaresma',
    title: 'Cifras de Músicas - Quaresma',
    author: 'Viola Católica',
    description: 'Cifras especiais para o período da Quaresma.',
    price: 1199,
    image: '2.png',
    category: 'Litúrgico',
  },
  {
    id: 'cifras-pascoal',
    title: 'Cifras de Músicas - Páscoa',
    author: 'Viola Católica',
    description: 'Seleção especial de músicas pascais para viola.',
    price: 1199,
    image: '3.png',
    category: 'Litúrgico',
  },
  {
    id: 'cifras-tempo-comum',
    title: 'Cifras de Músicas - Tempo Comum',
    author: 'Viola Católica',
    description: 'Músicas para o tempo ordinário da liturgia católica.',
    price: 1199,
    image: '4.png',
    category: 'Litúrgico',
  },
  {
    id: 'cifras-partes-fixas',
    title: 'Cifras de Músicas - Partes Fixas',
    author: 'Viola Católica',
    description: 'Partes fixas da missa e liturgia em cifras para viola.',
    price: 1199,
    image: '5.png',
    category: 'Litúrgico',
  },
  {
    id: 'cifras-marianas',
    title: 'Cifras de Músicas - Marianas',
    author: 'Viola Católica',
    description: 'Cifras dedicadas às músicas marianas em homenagem a Maria.',
    price: 1199,
    image: '6.png',
    category: 'Marianas',
  },
  {
    id: 'cifras-adoracao',
    title: 'Cifras de Músicas - Adoração',
    author: 'Viola Católica',
    description: 'Cifras de cantos de adoração e louvor para viola.',
    price: 1199,
    image: '7.png',
    category: 'Adoração',
  },
  {
    id: 'cifras-grupos-oracao',
    title: 'Cifras de Músicas - Grupos de Oração',
    author: 'Viola Católica',
    description: 'Músicas perfeitas para grupos de oração e encontros espirituais.',
    price: 1199,
    image: '9.png',
    category: 'Comunidade',
  },
  {
    id: 'cifras-que-nos-marcaram',
    title: 'Cifras de Músicas que nos Marcaram',
    author: 'Viola Católica',
    description: 'Coletânea de músicas que nos marcaram.',
    price: 1199,
    image: '10.png',
    category: 'Popular',
  },
  {
    id: 'cifras-infantis',
    title: 'Cifras de Músicas Infantis',
    author: 'Viola Católica',
    description: 'Coletânea de músicas infantis catalogadas com cifras em viola.',
    price: 1199,
    image: '11.png',
    category: 'Infantil',
  },
]

const SectionStyle = styled.section`
  width: 100%;
  min-height: 60vh;
  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    min-height: fit-content;
  }

  background-color: ${ Colors.dark };
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;

  @media (min-width: ${Sizes.mediaQueryBreak4}) {
    padding-bottom: 50px;
  }

  & .ebooksList {
    width: 80%;
    @media (max-width: ${Sizes.mediaQueryBreak2}) {
      width: 100%;
    }
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }

  & > h3 {
    width: 40%;
    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      width: 90%;
    }

    text-align: center;
    color: ${ Colors.white };
    margin-top: 30px;
    margin-bottom: 15px;
    font-size: ${ Sizes.bigFontSize4};
    font-weight: normal;
  }

  & .btnYellow {
    margin: 20px;
    font-size: 15px;
    padding: 8px;

    @media (min-width: ${Sizes.mediaQueryBreak2}) {
      width: 300px;
      line-height: 30px;
    }

  & .btnCream {
    background: white2;
    margin: 30px;
    text-align: center;
    font-size: ${ Sizes.bigFontSize2};
    padding: 15px;
   
    @media (min-width: ${Sizes.mediaQueryBreak2}) {
      width: 300px;
      line-height: 30px;
    }
  }
}

& .digitalFilesText {
  color: white;
  font-size: 15px;
  position: absolute;
  right: 120px;
  bottom: 40px;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      right: 10px;
      bottom: 10px;
    }
}
`;

const EbookStyle = styled.button`
  transition: transform .1s;
  background-color: ${ Colors.dark };
  border: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  width: 140px;
  height: 190px;
  margin: 15px;
  background-image: ${ props => `url(ebooks/${props.backgroundImage})` };
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  color: white;
  padding: 0;

  &:hover {
    transform: scale(1.2);
  }

  & h2 {
    font-size: ${ Sizes.bigFontSize2};
  }
`;

const ModalStyle = styled.div`
  display: flex;
  ${(props) => {
    if (!props.modalShow) {
      return `display: none;`;
    }
  }};

font-size: 100px;
  background-color: rgba(0, 0, 0, 0.5);
  position: fixed;  
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  top: 0;
  bottom: 0;
  right: 0;
  left: 0;
  
  /* padding: 50px; */

  overflow-y: scroll;

  & .modal-content {
    position: static;
    width: 50%;
    height: 100%;

    @media (max-width: ${Sizes.mediaQueryBreak2}) {
      width: 85%;
    }
  }

  & .modal-content img {
    width: 100%;
  }

  & .btn-close-modal {
    background-color: transparent;
    border: none;
    position: fixed;
    right: 1%;
    top: 20px;
    color: white;
    font-size: 25px;
    text-decoration: none;
    text-align: center;
    cursor: pointer;

    width: 50px;
    height: 50px;
    @media (max-width: ${Sizes.mediaQueryBreak2}) {
      width: 25px;
      height: 25px;
    }
  }
`;

const Section = (props) => {
  const navigate = useNavigate();


  const handleEbookClick = (ebook) => {
    // Navega para a página de detalhes do produto
    navigate(`/produto/${ebook.id}`);
  };

  return (
    <SectionStyle>
        <h3 className='fontTitle'>Se preferir, pode adquirir o seu preferido <span className='yellow'>individualmente</span></h3>

        <div className='ebooksList'>
          { ebooks.map((ebook, index) => (
            <EbookStyle 
              key={ index }
              onClick={() => handleEbookClick(ebook)}
              backgroundImage={ ebook.image }
              title={ ebook.title }
            />
          )) }
        </div>

        

    

        <ModalStyle modalShow={props.modalShow} onClick={() => props.setModalShow(false)}>
          <button className='btn-close-modal' onClick={(e) => e.preventDefault()}>X</button>
          <div className='modal-content' onClick={(e) => e.stopPropagation()}>
            {
              Array.from({length: 33},(_, x) => {
                return <img key={x} src={`ebooks/sumario/${x + 1}.jpg`} alt={`Sumário página ${x + 1}`} />
              })
            }
          </div>
        </ModalStyle>
    </SectionStyle>
  );
}

export default Section;
