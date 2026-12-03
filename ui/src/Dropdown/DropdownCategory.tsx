import Div from '@smart-react-components/core/Element/Div'
import { ContentElement } from '@smart-react-components/core/types'
import React from 'react'
import { PrivateProps } from './DropdownItem'

export interface Props {
  children: React.JSX.Element | React.JSX.Element[]
  label: ContentElement
}

const DropdownCategory: React.FC<Props> = props => {
  const privateProps = props as any as PrivateProps

  return (
    <>
      <Div fontWeight={privateProps.isSoft ? '$fontWeight.bold' : '$fontWeight.semibold'}>{props.label}</Div>
      { (Array.isArray(props.children) ? props.children : [props.children]).map((item, idx) => React.cloneElement(item, {
        key: item.key ?? idx,
        hasHover: privateProps.hasHover,
        hasWaveEffect: privateProps.hasWaveEffect,
        isOutline: privateProps.isOutline,
        isSoft: privateProps.isSoft,
        palette: privateProps.palette,
        setStatus: privateProps.setStatus,
        waveEffectPalette: privateProps.waveEffectPalette,
      })) }
    </>
  )
}

export default DropdownCategory
