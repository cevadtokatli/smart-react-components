import { IntrinsicStyledCoreProps } from '@smart-react-components/core/element-props/intrinsic-styled-core-props'
import { ContentElement, JSXElementProps, PaletteProp, Partial, ResponsiveProp, SetState, ShapeProp, SizeProp } from '@smart-react-components/core/types'
import { JSX } from 'react'
import { FormValue } from '../types'

export interface GenericProps<T extends FormValue | FormValue[] = FormValue | FormValue[]> extends
  Partial<ResponsiveProp<'size', SizeProp>>,
  IntrinsicStyledCoreProps {
  active: T
  children: JSX.Element | JSX.Element[]
  elementProps?: JSXElementProps
  hasBorder?: boolean
  hasHover?: boolean
  hasWaveEffect?: boolean
  isBlock?: boolean
  isDisabled?: boolean
  isRequired?: boolean
  isOutline?: boolean
  isSoft?: boolean
  label?: ContentElement
  leftAddon?: ContentElement
  leftIcon?: ContentElement
  palette?: PaletteProp
  rightAddon?: ContentElement
  rightIcon?: ContentElement
  shape?: ShapeProp
  setActive: SetState<T>
  waveEffectPalette?: PaletteProp
}
