import extractElementProps from '@smart-react-components/core/element-props'
import clickEvents, { ClickEvents } from '@smart-react-components/core/element-props/click-events'
import { ContentElement, JSXElementProps, PaletteProp, Partial, ResponsiveProp, ShapeProp, SizeProp } from '@smart-react-components/core/types'
import React from 'react'
import { OrderPosition } from '../types'
import InputAddonElement from '../components/Input/InputAddonElement'
import { isItemClickable } from '../util/props'

export interface Props extends
  Partial<ResponsiveProp<'size', SizeProp>>,
  ClickEvents {
  children: ContentElement
  elementProps?: JSXElementProps
  isOutline?: boolean
  isSeparated?: boolean
  isSoft?: boolean
  palette?: PaletteProp
}

interface PrivateProps {
  cursorKey?: string
  hasBorder: boolean
  isDisabled: boolean
  isFocused: boolean
  isReadOnly: boolean
  position: OrderPosition
  shape: ShapeProp
}

const InputAddon = React.forwardRef<HTMLDivElement, Props>((
  {
    elementProps = {},
    ...props
  },
  forwardRef
) => {
    const privateProps = props as any as PrivateProps

    return (
      <InputAddonElement
        addonPosition={privateProps.position}
        cursorKey={privateProps.cursorKey}
        hasBorder={privateProps.hasBorder}
        inputSize={props.size}
        inputSizeSm={props.sizeSm}
        inputSizeMd={props.sizeMd}
        inputSizeLg={props.sizeLg}
        inputSizeXl={props.sizeXl}
        isClickable={isItemClickable(props)}
        isDisabled={privateProps.isDisabled}
        isFocused={privateProps.isFocused}
        isOutline={props.isOutline}
        isReadOnly={privateProps.isReadOnly}
        isSeparated={props.isSeparated}
        isSoft={props.isSoft}
        palette={props.palette}
        ref={forwardRef}
        shape={privateProps.shape}
        {...extractElementProps(props, [clickEvents])}
        {...elementProps}
      >
        {props.children}
      </InputAddonElement>
    )
  }
)

InputAddon.displayName = 'SRCAddon'

export default InputAddon
