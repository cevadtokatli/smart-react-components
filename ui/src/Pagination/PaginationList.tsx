import extractElementProps from '@smart-react-components/core/element-props'
import intrinsicStyledCoreProps, { IntrinsicStyledCoreProps } from '@smart-react-components/core/element-props/intrinsic-styled-core-props'
import { Theme } from '@smart-react-components/core/theme'
import { JSXElementProps, PaletteProp, ShapeProp } from '@smart-react-components/core/types'
import React from 'react'
import { useTheme } from 'styled-components'
import PaginationListElement from '../components/Pagination/PaginationListElement'
import { getWaveEffectPalette } from '../util/wave-effect'

export interface Props extends IntrinsicStyledCoreProps {
  children: React.JSX.Element[]
  elementProps?: JSXElementProps
  hasWaveEffect?: boolean
  isFixedSize?: boolean
  isOutline?: boolean
  isSoft?: boolean
  palette?: PaletteProp
  shape?: ShapeProp
  waveEffectPalette?: PaletteProp
}

const PaginationList: React.FC<Props> = ({
  hasWaveEffect = true,
  palette = 'primary',
  shape = 'rectangle',
  ...props
}) => {
  const theme = useTheme() as Theme

  const waveEffectPalette = React.useMemo(() => getWaveEffectPalette(props, theme.$.vars.isDarkMode), [props.waveEffectPalette, palette, props.isOutline, props.isSoft, theme.$.vars.isDarkMode])

  return (
    <PaginationListElement
      {...extractElementProps(props, [intrinsicStyledCoreProps])}
      {...props.elementProps}
    >
      { props.children.map((item, idx) => React.cloneElement(item, {
        key: item.key ?? idx,
        hasWaveEffect,
        isFixedSize: props.isFixedSize,
        isOutline: props.isOutline,
        isSoft: props.isSoft,
        palette,
        shape,
        waveEffectPalette,
      })) }
    </PaginationListElement>
  )
}

export default PaginationList
