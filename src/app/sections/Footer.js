import React from 'react';
import styled from 'styled-components'
import { Colors } from '../utils/colors'

const FooterStyle = styled.footer`
  background-color: ${ Colors.dark };
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${ Colors.textTertiary };
  font-size: 12px;

  & a {
    color: white;
    text-decoration: none;
  }

  .content {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 4px;
    line-height: 1.2;
  }

  @media (min-width: 640px) {
    font-size: 13px;
    .content {
      flex-direction: row;
      justify-content: center;
      gap: 12px;
    }
  }

  @media (min-width: 1024px) {
    font-size: 14px;
  }
`;

const Footer = () => {

  return (
    <FooterStyle role="contentinfo">
      <div className="content">
        <span>Musitech Studio Digital LTDA</span>
        <span>CNPJ 40.126.747/0001-05</span>
        <span>Todos os direitos reservados © 2026</span>
      </div>
    </FooterStyle>
  );
}

export default Footer;