import logoImg from 'assets/images/logo.png';
import { LogoContainer, LogoImage, LogoTitle } from './Logo.styles'

export const Logo = () => (
  <LogoContainer to='/map'>
    <LogoImage src={logoImg} alt='Skiing logo' />
    <LogoTitle>Skiing</LogoTitle>
  </LogoContainer>
);
