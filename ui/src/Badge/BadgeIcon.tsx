import extractElementProps from '@smart-react-components/core/element-props'
import clickEvents, { ClickEvents } from '@smart-react-components/core/element-props/click-events'
import { JSXElementProps, PaletteProp, ShapeProp } from '@smart-react-components/core/types'
import React from 'react'
import { OrderPosition } from '../types'
import BadgeIconElement from '../components/Badge/BadgeIconElement'
import { isItemClickable } from '../util/props'

export interface Props extends ClickEvents {
  children: React.JSX.Element
  elementProps?: JSXElementProps
}

interface PrivateProps {
  isOutline: boolean
  isSoft: boolean
  palette: PaletteProp
  position: OrderPosition
  shape: ShapeProp
}

const BadgeIcon: React.FC<Props> = ({
  elementProps = {},
  ...props
}) => {
  const privateProps = props as any as PrivateProps

  return (
    <BadgeIconElement
      {...extractElementProps(props, [clickEvents])}
      {...elementProps}
      iconPosition={privateProps.position}
      isClickable={isItemClickable(props)}
      isOutline={privateProps.isOutline}
      isSoft={privateProps.isSoft}
      palette={privateProps.palette}
      shape={privateProps.shape}
    >
      {props.children}
    </BadgeIconElement>
  )
}

BadgeIcon.displayName = 'SRCBadgeIcon'

export default BadgeIcon
