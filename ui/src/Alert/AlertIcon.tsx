import extractElementProps from '@smart-react-components/core/element-props'
import clickEvents, { ClickEvents } from '@smart-react-components/core/element-props/click-events'
import { JSXElementProps, PaletteProp, ResponsiveProp, SizeProp } from '@smart-react-components/core/types'
import React from 'react'
import AlertIconElement from '../components/Alert/AlertIconElement'
import { OrderPosition } from '../types'
import { isItemClickable } from '../util/props'

export interface Props extends ClickEvents {
  children: React.JSX.Element
  elementProps?: JSXElementProps
  hasBackground?: boolean
  hasHover?: boolean
  palette?: PaletteProp
}

interface PrivateProps extends ResponsiveProp<'size', SizeProp> {
  alertPalette: PaletteProp
  isOutline: boolean
  isSoft: boolean
  position: OrderPosition
}

const AlertIcon: React.FC<Props> = ({
  elementProps = {},
  hasBackground = true,
  ...props
}) => {
  const privateProps = props as any as PrivateProps

  return (
    <AlertIconElement
      alertPalette={privateProps.alertPalette ?? props.palette}
      alertIconSize={privateProps.size}
      alertIconSizeSm={privateProps.sizeSm}
      alertIconSizeMd={privateProps.sizeMd}
      alertIconSizeLg={privateProps.sizeLg}
      alertIconSizeXl={privateProps.sizeXl}
      hasBackground={hasBackground}
      hasHover={props.hasHover}
      iconPosition={privateProps.position}
      isClickable={isItemClickable(props)}
      isOutline={privateProps.isOutline}
      isSoft={privateProps.isSoft}
      palette={props.palette ?? privateProps.alertPalette}
      {...extractElementProps(props, [clickEvents])}
      {...elementProps}
    >{props.children}</AlertIconElement>
  )
}

AlertIcon.displayName = 'SRCAlertIcon'

export default AlertIcon
