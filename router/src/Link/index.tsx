import A from '@smart-react-components/core/Element/A'
import extractElementProps from '@smart-react-components/core/element-props'
import clickEvents, { ClickEvents } from '@smart-react-components/core/element-props/click-events'
import intrinsicStyledCoreProps, { IntrinsicStyledCoreProps } from '@smart-react-components/core/element-props/intrinsic-styled-core-props'
import React from 'react'
import { StyledComponent } from 'styled-components'
import useLink, { LinkProps } from '../hooks/useLink'

export interface Props extends LinkProps, ClickEvents, IntrinsicStyledCoreProps {
  as?: StyledComponent<typeof A, {}>
}

const Link: React.FC<Props> = ({ elementProps = {}, isExact = true, ...props }) => {
  const { children, handleOnClick, isActivating, isActive, to } = useLink({
    children: props.children,
    isDisabled: props.isDisabled,
    isExact,
    onClick: props.onClick,
    path: props.path,
    to: props.to,
  })

  return (
    <A
      as={props.as}
      {...(props.isDisabled && { pointerEvents: 'none' })}
      {...extractElementProps(props, [clickEvents, intrinsicStyledCoreProps])}
      {...elementProps}
      className={`${elementProps.className ?? ''} ${isActive ? 'active' : ''} ${isActivating ? 'activating' : ''}`}
      href={to}
      onClick={handleOnClick}
    >
      {children}
    </A>
  )
}

export default Link
