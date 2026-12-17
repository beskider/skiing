import { RESORT_STATUS } from "types/resort";
import { ReactComponent as OpenResortStatusIcon } from "assets/icons/button-icon.svg";
import { ReactComponent as ClosedResortStatusIcon } from "assets/icons/cable-car-icon.svg";
import { ReactComponent as UnknownResortStatusIcon } from "assets/icons/chairs-icon.svg";

import styled from 'styled-components';

export const Wrapper = styled.div`  
  display: flex;  
  justify-content: center;  
  align-items: center;
  width: 30px;
  border: 1px solid blue;
  svg {
    height: 100%;    
    width: 100%;    
  }
`


export const StatusIcon = ({ status = RESORT_STATUS.UNKNOWN}) => {

  const renderStatusIcon = status => {

    switch (status) {
      case RESORT_STATUS.OPEN:
        return <OpenResortStatusIcon />;
      case RESORT_STATUS.CLOSED:
        return <ClosedResortStatusIcon />;      
      default:
        return <UnknownResortStatusIcon />;
    }
  }



  return (
    <Wrapper>    
      { renderStatusIcon(status) }
    </Wrapper>
  )
}
