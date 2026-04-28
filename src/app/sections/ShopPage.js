import React, { useState, useMemo } from 'react';
import styled from 'styled-components';
import { Sizes } from '../utils/sizes';
import { Colors } from '../utils/colors';
import ProductCard from '../components/ProductCard';

// Database de produtos com imagens reais
// ORDEM: Coleção Completa sempre em primeiro, depois mantém a sequência visual da tela de início
const PRODUCTS_DATABASE = [
  // 1) E-book completo
  {
    id: 'colecao-completa-13-1',
    title: 'COLEÇÃO COMPLETA: 13 EM 1',
    price: 7990,
    originalPrice: 14990,
    image: '/capaEbooksLoja/colecaocompleta.png',
    category: 'Coleções',
    rating: 4.8,
    reviews: 128,
    description: 'Este e-book é a união de todos os 13 e-books. Ao total, são mais de 500 cifras, separadas por tempo litúrgico, por categorias (canto de entrada, ato penitencial, glória, etc), músicas Marianas, músicas para Adoração, músicas mais conhecidas, músicas que nos marcaram, músicas para grupo de oração e muito mais!',
  },

  // 2) Fingerstyle
  {
    id: 'cifras-fingerstyle',
    title: 'Tablaturas católicas para Fingerstyle',
    price: 3990,
    originalPrice: 5990,
    image: '/capaEbooksLoja/fingerstyle.png',
    category: 'Técnica',
    rating: 4.7,
    reviews: 145,
    description: '20 tablaturas especiais para se tocar no Fingerstyle.',
  },

  // 3) Advento
  {
    id: 'cifras-advento',
    title: 'Cifras de Músicas - Advento',
    price: 1199,
    originalPrice: 1599,
    image: '/capaEbooksLoja/musicasAdvento.png',
    category: 'Litúrgico',
    rating: 4.7,
    reviews: 172,
    description: 'Cifras especiais para o período do Advento.',
  },

  // 4) Natal
  {
    id: 'cifras-natal',
    title: 'Cifras de Músicas - Natal',
    price: 1199,
    originalPrice: 1599,
    image: '/capaEbooksLoja/musicasnatal.png',
    category: 'Litúrgico',
    rating: 4.8,
    reviews: 189,
    description: 'Cifras natalinas especiais para este tempo litúrgico.',
  },

  // 5) Quaresma
  {
    id: 'cifras-quaresma',
    title: 'Cifras de Músicas - Quaresma',
    price: 1199,
    originalPrice: 1599,
    image: '/capaEbooksLoja/musicasquaresma.png',
    imageFocus: '50% 8%',
    imageFocusMobile: '50% 0%',
    imageMobileFit: 'contain',
    category: 'Litúrgico',
    rating: 4.7,
    reviews: 156,
    description: 'Cifras especiais para o período da Quaresma.',
  },

  // 6) Páscoa
  {
    id: 'cifras-pascoal',
    title: 'Cifras de Músicas - Páscoa',
    price: 1199,
    originalPrice: 1599,
    image: '/capaEbooksLoja/musicaspascoa.png',
    imageFocus: '50% 18%',
    imageFocusMobile: '50% 0%',
    imageMobileFit: 'contain',
    category: 'Litúrgico',
    rating: 4.7,
    reviews: 134,
    description: 'Seleção especial de músicas pascais. Cristo ressuscitou!',
  },

  // 7) Tempo comum
  {
    id: 'cifras-tempo-comum',
    title: 'Cifras de Músicas - Tempo Comum',
    price: 1199,
    originalPrice: 1599,
    image: '/capaEbooksLoja/tempocomum.png',
    category: 'Litúrgico',
    rating: 4.7,
    reviews: 167,
    description: 'Músicas para o tempo comum. O maior tempo litúrgico da igreja.',
  },

  // 8) Partes fixas
  {
    id: 'cifras-partes-fixas',
    title: 'Cifras de Músicas - Partes Fixas',
    price: 1199,
    originalPrice: 1599,
    image: '/capaEbooksLoja/musicaspartesfixas.png',
    category: 'Litúrgico',
    rating: 4.5,
    reviews: 112,
    description: 'Cantos para as partes fixas da Santa Missa: ato penitencial; hino de louvor; Santo; cordeiro; e muito mais!',
  },

  // 9) Adoração
  {
    id: 'cifras-adoracao',
    title: 'Cifras de Músicas - Adoração',
    price: 1199,
    originalPrice: 1599,
    image: '/capaEbooksLoja/adoracao.png',
    category: 'Adoração',
    rating: 4.8,
    reviews: 198,
    description: 'Cifras especiais de cantos para o momento de adoração.',
  },

  // 10) Marianas
  {
    id: 'cifras-marianas',
    title: 'Cifras de Músicas - Marianas',
    price: 1199,
    originalPrice: 1599,
    image: '/capaEbooksLoja/marianas.png',
    category: 'Marianas',
    rating: 4.6,
    reviews: 145,
    description: 'Cifras dedicadas a Maria, mãe de Deus e também nossa.',
  },

  // 11) Grupo de oração
  {
    id: 'cifras-grupos-oracao',
    title: 'Cifras de Músicas - Grupos de Oração',
    price: 1199,
    originalPrice: 1599,
    image: '/capaEbooksLoja/gruposdeoracao.png',
    category: 'Comunidade',
    rating: 4.7,
    reviews: 156,
    description: 'Músicas especiais para grupo de oração: Espírito Santo; cura e louvor.',
  },

  // 12) Infantis
  {
    id: 'cifras-infantis',
    title: 'Cifras de Músicas Infantis',
    price: 1199,
    originalPrice: 1599,
    image: '/capaEbooksLoja/musicasinfantis.png',
    category: 'Infantil',
    rating: 4.6,
    reviews: 89,
    description: 'Coletânea de músicas infantis para tocar junto às nossas crianças.',
  },

  // 13) Mais conhecidas (novo item)
  {
    id: 'cifras-mais-conhecidas',
    title: 'Cifras de Músicas - Mais Conhecidas',
    price: 1199,
    originalPrice: 1599,
    image: '/capaEbooksLoja/maisconhecidas.png',
    category: 'Popular',
    rating: 4.7,
    reviews: 140,
    description: 'Seleção das músicas mais conhecidas e populares entre nossos leitores.',
  },

  // 14) Nos marcaram
  {
    id: 'cifras-que-nos-marcaram',
    title: 'Cifras de Músicas que nos Marcaram',
    price: 1199,
    originalPrice: 1599,
    image: '/capaEbooksLoja/musicasmarcantes.png',
    category: 'Popular',
    rating: 4.9,
    reviews: 234,
    description: 'Dezenas de músicas que marcaram uma geração. Como era bom o nosso tempo!',
  },

  // 15) Músicas Extras (Gratuito)
  {
    id: 'cifras-musicas-extras',
    title: 'Cifras de Músicas Extras',
    price: 0, // Gratuito
    originalPrice: 0,
    image: '/capaEbooksLoja/image.png',
    category: 'Extra',
    rating: 4.8,
    reviews: 156,
    description: 'Coletânea extra de músicas católicas: refrões meditativos, cantos de paz, adoração, batismo, dízimo, bíblia e muito mais! Totalmente gratuito.',
    downloadUrl: '/ebbokspdfs/13-EXTRA.pdf',
    isFree: true,
  },
];

const PageContainer = styled.section`
  width: 100%;
  background: linear-gradient(135deg, ${Colors.background} 0%, ${Colors.surface} 100%);
  padding: 80px 20px 60px;
  position: relative;
  min-height: 100vh;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    padding: 50px 20px 40px;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100px;
    background: linear-gradient(90deg, rgba(255, 215, 0, 0.05) 0%, transparent 50%, rgba(255, 215, 0, 0.05) 100%);
    pointer-events: none;
  }
`;

const ContentWrapper = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 50px;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    margin-bottom: 35px;
  }

  & h1 {
    color: ${Colors.yellow};
    font-size: 48px;
    font-weight: 700;
    margin: 0 0 15px 0;
    letter-spacing: -0.5px;
    line-height: 1.2;

    @media (max-width: ${Sizes.mediaQueryBreak2}) {
      font-size: 36px;
    }

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 28px;
    }

    & span {
      color: ${Colors.gold};
    }
  }

  & p {
    color: ${Colors.textSecondary};
    font-size: 16px;
    max-width: 600px;
    margin: 0 auto;
    line-height: 1.7;
    font-weight: 400;

    @media (max-width: ${Sizes.mediaQueryBreak1}) {
      font-size: 14px;
    }
  }
`;

const FilterGroup = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  align-items: start;
  width: 100%;
  margin: 0 0 20px 0;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  @media (max-width: 380px) {
    grid-template-columns: repeat(1, 1fr);
  }
`;

const FilterButton = styled.button`
  padding: 12px 18px;
  width: 100%;
  text-align: center;
  background: ${(props) => (props.active ? Colors.yellow : Colors.surface)};
  color: ${(props) => (props.active ? Colors.background : Colors.textSecondary)};
  border: 2px solid ${(props) => (props.active ? Colors.yellow : Colors.gold)};
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
  transition: all 0.2s;
  text-transform: uppercase;
  letter-spacing: 0.8px;

  &:hover {
    background: ${Colors.yellow};
    color: ${Colors.background};
    border-color: ${Colors.yellow};
    transform: translateY(-2px);
  }

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 3px solid ${Colors.yellow};
    outline-offset: 2px;
  }
`;

/* Controle de busca/ordenacao removido conforme solicitado (UI simplificada) */

const StatsBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 30px 0;
  padding: 18px 24px;
  background: ${Colors.surface};
  border: 2px solid ${Colors.gold};
  border-radius: 8px;

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    flex-direction: column;
    text-align: center;
    gap: 12px;
  }

  & .results-count {
    color: ${Colors.yellow};
    font-weight: 700;
    font-size: 16px;
    letter-spacing: 0.5px;
  }

  & .view-options {
    display: flex;
    gap: 10px;

    & button {
      padding: 8px 14px;
      background: ${Colors.background};
      border: 1px solid ${Colors.gold};
      color: ${Colors.textSecondary};
      border-radius: 6px;
      cursor: pointer;
      font-size: 12px;
      font-weight: 600;
      transition: all 0.2s;

      &:hover {
        background: ${Colors.surfaceLight};
        border-color: ${Colors.yellow};
        color: ${Colors.yellow};
      }

      &.active {
        background: ${Colors.yellow};
        color: ${Colors.background};
        border-color: ${Colors.yellow};
      }

      &:focus-visible {
        outline: 2px solid ${Colors.yellow};
        outline-offset: 1px;
      }
    }
  }
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
  margin-bottom: 60px;

  @media (max-width: ${Sizes.mediaQueryBreak2}) {
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 20px;
  }

  @media (max-width: ${Sizes.mediaQueryBreak1}) {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
`;

const NoResults = styled.div`
  text-align: center;
  padding: 80px 20px;
  background: ${Colors.surface};
  border: 2px dashed ${Colors.gold};
  border-radius: 12px;
  color: ${Colors.textSecondary};

  & h3 {
    font-size: 24px;
    color: ${Colors.yellow};
    margin-bottom: 10px;
    font-weight: 700;
  }

  & p {
    font-size: 16px;
    line-height: 1.6;
    color: ${Colors.textSecondary};
  }
`;

const ShopPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  // Extrair categorias únicas (removendo 'Técnica' da lista de filtros)
  const categories = ['Todos', ...Array.from(new Set(PRODUCTS_DATABASE.map((p) => p.category))).filter((c) => c !== 'Técnica')];

  // Filtrar e ordenar produtos
  const filteredProducts = useMemo(() => {
    let filtered = PRODUCTS_DATABASE;

    // Filtro por categoria (inclui filtro especial Fingerstyle)
    if (selectedCategory !== 'Todos') {
      if (selectedCategory === 'Fingerstyle') {
        filtered = filtered.filter((p) => p.id === 'cifras-fingerstyle' || p.title.toLowerCase().includes('fingerstyle'));
      } else {
        filtered = filtered.filter((p) => p.category === selectedCategory);
      }
    }

    // Mantém Coleção Completa sempre em primeiro
    const completeBook = filtered.find((p) => p.id === 'colecao-completa-13-1');
    const otherProducts = filtered.filter((p) => p.id !== 'colecao-completa-13-1');

    // Retornar Coleção Completa em primeiro, depois os outros (ordem original)
    return completeBook ? [completeBook, ...otherProducts] : otherProducts;
  }, [selectedCategory]);

  return (
    <PageContainer role="main" aria-label="Loja de e-books Violão Católico">
      <ContentWrapper>
        <Header>
          <h1>
            Nossa Loja de <span>E-books</span>
          </h1>
          <p>Cifras de qualidade para todo músico católico.</p>
        </Header>

        {/* Barra de busca e ordenação removida conforme solicitado */}

        <FilterGroup role="group" aria-label="Filtrar por categoria">
          {categories.map((category) => (
            <React.Fragment key={category}>
              <FilterButton
                key={`${category}-btn`}
                active={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                role="radio"
                aria-checked={selectedCategory === category}
              >
                {category}
              </FilterButton>

              {/* inserir o filtro Fingerstyle logo após 'Coleções' */}
              {category === 'Coleções' && (
                <FilterButton
                  key="Fingerstyle"
                  active={selectedCategory === 'Fingerstyle'}
                  onClick={() => setSelectedCategory('Fingerstyle')}
                  role="radio"
                  aria-checked={selectedCategory === 'Fingerstyle'}
                >
                  Fingerstyle
                </FilterButton>
              )}
            </React.Fragment>
          ))}
        </FilterGroup>

        <StatsBar>
          <span 
            className="results-count"
            role="status"
            aria-live="polite"
          >
            {filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''} encontrado
            {filteredProducts.length !== 1 ? 's' : ''}
          </span>
        </StatsBar>

        {filteredProducts.length > 0 ? (
          <ProductsGrid role="grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductsGrid>
        ) : (
          <NoResults role="status">
            <h3>Nenhum produto encontrado</h3>
            <p>Tente ajustar seus filtros ou termos de busca</p>
          </NoResults>
        )}
      </ContentWrapper>
    </PageContainer>
  );
};

export default ShopPage;
