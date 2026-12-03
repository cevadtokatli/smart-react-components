import Div from '@smart-react-components/core/Element/Div'
import { ContentElement } from '@smart-react-components/core/types'
import React from 'react'
import { PrivateProps } from './Option'

export interface Props {
  children: React.JSX.Element | React.JSX.Element[]
  label: ContentElement
}

const OptionGroup: React.FC<Props> = props => {
  const privateProps = props as any as PrivateProps

  return (
    <>
      <Div fontWeight="$fontWeight.semibold">{props.label}</Div>
      { (Array.isArray(props.children) ? props.children : [props.children]).map((item, idx) => React.cloneElement(item, {
        key: item.key ?? idx,
        active: privateProps.active,
        cursorKey: privateProps.cursorKey,
        hasHover: privateProps.hasHover,
        hasWaveEffect: privateProps.hasWaveEffect,
        hovered: privateProps.hovered,
        isEmbedded: privateProps.isEmbedded,
        isOutline: privateProps.isOutline,
        isSoft: privateProps.isSoft,
        palette: privateProps.palette,
        setActive: privateProps.setActive,
        setHovered: privateProps.setHovered,
        waveEffectPalette: privateProps.waveEffectPalette,
        ...(privateProps.isDisabled && { isDisabled: privateProps.isDisabled }),
      })) }
    </>
  )
}

OptionGroup.displayName = 'OptionGroup'

export default OptionGroup
