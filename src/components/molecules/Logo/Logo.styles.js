import styled from 'styled-components';
import { NavLink } from 'react-router-dom';

export const LogoContainer = styled(NavLink)`
  text-decoration: none;
  height: 100%;  
  display: flex;
  justify-content: start;
  align-items: center;
  padding-left: 1rem;
  &:hover {  
    filter: brightness(1.75);
    transition-duration: 0.5s;  
  }
`

export const LogoImage = styled.img`    
  height: 70%;
  object-fit: contain;
  display: none;
  ${({ theme }) => theme.mediaQuery.tablet} {
    display: unset;
  }
`

export const LogoTitle = styled.h2`    
  color: ${({ theme }) => theme.color.lighterBlue};
`
