import extractElementProps from '@smart-react-components/core/element-props'
import intrinsicStyledCoreProps from '@smart-react-components/core/element-props/intrinsic-styled-core-props'
import React from 'react'
import ButtonListElement from '../components/Button/ButtonListElement'
import { ButtonListGenericProps } from '../types/button'

export interface Props extends ButtonListGenericProps {
  hasSpace?: boolean
  template?: React.JSX.Element
}

const ButtonList: React.FC<Props> = ({
  elementProps = {},
  hasSpace = true,
  template = <ButtonListElement />,
  ...props
}) => React.cloneElement(template, {
  ...extractElementProps(props, [intrinsicStyledCoreProps]),
  ...elementProps,
  buttonSize: props.size ?? 'medium',
  buttonSizeSm: props.sizeSm,
  buttonSizeMd: props.sizeMd,
  buttonSizeLg: props.sizeLg,
  buttonSizeXl: props.sizeXl,
  hasSpace,
  isBlock: props.isBlock,
  length: props.children.length,
  ...template.props,
  children: props.children.map((item, idx) => item && React.cloneElement(item, {
    key: item.key ?? idx,
    hasHover: props.hasHover ?? item.props.hasHover,
    hasSpace: hasSpace ?? item.props.hasSpace,
    hasWaveEffect: props.hasWaveEffect ?? item.props.hasWaveEffect,
    isBlock: props.isBlock ?? item.props.isBlock,
    isLink: props.isLink ?? item.props.isLink,
    isOutline: props.isOutline ?? item.props.isOutline,
    isSoft: props.isSoft ?? item.props.isSoft,
    palette: props.palette ?? item.props.palette,
    shape: props.shape ?? item.props.shape,
    size: props.size ?? item.props.size,
    sizeSm: props.sizeSm ?? item.props.sizeSm,
    sizeMd: props.sizeMd ?? item.props.sizeMd,
    sizeLg: props.sizeLg ?? item.props.sizeLg,
    sizeXl: props.sizeXl ?? item.props.sizeXl,
    waveEffectPalette: props.waveEffectPalette,
  })),
})

export default ButtonList
