import { Theme } from '@smart-react-components/core/theme'
import { JSXElementProps, PaletteProp, Partial, ResponsiveProp, SetState, SizeProp } from '@smart-react-components/core/types'
import React from 'react'
import { useTheme } from 'styled-components'
import DropdownListElement from '../components/Dropdown/DropdownListElement'
import { getWaveEffectPalette } from '../util/wave-effect'

export interface Props extends Partial<ResponsiveProp<'size', SizeProp>> {
  children: React.JSX.Element | React.JSX.Element[]
  elementProps?: JSXElementProps
  hasHover?: boolean
  hasWaveEffect?: boolean
  isOutline?: boolean
  isSoft?: boolean
  palette?: PaletteProp
  waveEffectPalette?: PaletteProp
}

interface PrivateProps {
  setStatus: SetState<boolean>
}

const DropdownList = React.forwardRef<HTMLDivElement, Props>((
  {
    elementProps = {},
    hasHover = true,
    hasWaveEffect = true,
    isOutline = true,
    palette = 'primary',
    size = 'medium',
    ...props
  },
  forwardRef
) => {
  const privateProps = props as any as PrivateProps

  const theme = useTheme() as Theme

  const waveEffectPalette = React.useMemo(() => getWaveEffectPalette(props, theme.$.vars.isDarkMode), [props.waveEffectPalette, palette, isOutline, props.isSoft, theme.$.vars.isDarkMode])

  return (
    <DropdownListElement
      dropdownListSize={size}
      dropdownListSizeSm={props.sizeSm}
      dropdownListSizeMd={props.sizeMd}
      dropdownListSizeLg={props.sizeLg}
      dropdownListSizeXl={props.sizeXl}
      isOutline={isOutline}
      isSoft={props.isSoft}
      palette={palette}
      ref={forwardRef}
      {...elementProps}
    >
      { (Array.isArray(props.children) ? props.children : [props.children]).map((item, idx) => item && React.cloneElement(item, { key: item.key ?? idx, hasHover: hasHover, hasWaveEffect: hasWaveEffect, isOutline: isOutline, isSoft: props.isSoft, palette: palette, setStatus: privateProps.setStatus, waveEffectPalette })) }
    </DropdownListElement>
  )
})

export default DropdownList
