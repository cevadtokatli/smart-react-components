import { PaletteProp } from '@smart-react-components/core/types'
import CSSTransition from '@smart-react-components/transition/CSSTransition'
import React from 'react'
import ButtonLoadingElement from '../components/Button/ButtonLoadingElement'
import Loading from '../Loading'

interface Props {
  children?: React.JSX.Element
  hasAnimation?: boolean
}

interface PrivateProps {
  isOutline: boolean
  isSoft: boolean
  palette: PaletteProp
  status: boolean
}

const ButtonLoading: React.FC<Props> = props => {
  const privateProps = props as any as PrivateProps

  const getColor = () => `!${privateProps.palette}.${
    !privateProps.isSoft
      ? !privateProps.isOutline ? 'font' : 'main'
      : !privateProps.isOutline ? 'softFont' : 'soft'
  }`

  return (
    <CSSTransition className="src-button-loading" duration={300} hasHideAnimation={props.hasAnimation} hasShowAnimation={props.hasAnimation} status={privateProps.status}>
      <ButtonLoadingElement hasAnimation={props.hasAnimation}>
        { props.children ?? <Loading color={getColor()} /> }
      </ButtonLoadingElement>
    </CSSTransition>
  )
}

ButtonLoading.displayName = 'SRCLoading'

export default ButtonLoading
