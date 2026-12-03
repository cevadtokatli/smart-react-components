import { Theme } from '@smart-react-components/core'
import extractElementProps from '@smart-react-components/core/element-props'
import intrinsicStyledSizeProps, { IntrinsicStyledSizeProps } from '@smart-react-components/core/element-props/intrinsic-styled-size-props'
import { ContentElement, JSXElementProps, Partial, ResponsiveProp, SetState, ShapeProp, SizeProp } from '@smart-react-components/core/types'
import CSSTransition from '@smart-react-components/transition/CSSTransition'
import { TransitionAfterCallback, TransitionBeforeCallback } from '@smart-react-components/transition/types'
import React from 'react'
import { ThemeContext } from 'styled-components'
import ModalElement from '../components/Modal/ModalElement'
import OverlayElement from '../components/Modal/OverlayElement'
import Overlay from '../Overlay'

export interface Props extends
  Partial<ResponsiveProp<'size', SizeProp>>,
  IntrinsicStyledSizeProps {
  afterHide?: TransitionAfterCallback
  afterShow?: TransitionAfterCallback
  beforeHide?: TransitionBeforeCallback
  beforeShow?: TransitionBeforeCallback
  children: ContentElement | ContentElement[]
  elementProps?: JSXElementProps
  hasBorder?: boolean
  hasHideAnimation?: boolean
  hasShowAnimation?: boolean
  hasOverlayBackground?: boolean
  hasOverlayBlurEffect?: boolean
  isBlock?: boolean
  isCentered?: boolean
  isDismissible?: boolean
  isStretched?: boolean
  isFullScreen?: boolean
  setStatus?: SetState<boolean>
  shape?: ShapeProp
  status?: boolean
  transitionClassName?: string
  transitionDuration?: number
}

const Modal: React.FC<Props> = ({
  elementProps = {},
  hasBorder = true,
  hasHideAnimation = true,
  hasShowAnimation = true,
  hasOverlayBackground = true,
  isDismissible = true,
  size = 'medium',
  shape = 'rectangle',
  status = true,
  ...props
}) => {
  const theme = React.useContext(ThemeContext) as Theme

  return (
    <CSSTransition
      afterHide={props.afterHide}
      afterShow={props.afterShow}
      beforeHide={props.beforeHide}
      beforeShow={props.beforeShow}
      className={props.transitionClassName ?? 'src-modal'}
      duration={props.transitionDuration ?? theme.$.transition.modalDuration}
      hasHideAnimation={hasHideAnimation}
      hasShowAnimation={hasShowAnimation}
      status={status}
    >
      <Overlay
        hasBackground={hasOverlayBackground}
        hasBlurEffect={props.hasOverlayBlurEffect}
        template={
          <OverlayElement
            duration={props.transitionDuration ?? theme.$.transition.modalDuration}
            isFullScreen={props.isFullScreen}
          />
        }
        {...(isDismissible && { onClick: () => props.setStatus(false) })}
      >
        <ModalElement
          {...extractElementProps(props, [intrinsicStyledSizeProps])}
          {...elementProps}
          isBlock={props.isBlock}
          isCentered={props.isCentered}
          isStretched={props.isStretched}
          isFullScreen={props.isFullScreen}
          hasBorder={hasBorder}
          modalSize={size}
          modalSizeSm={props.sizeSm}
          modalSizeMd={props.sizeMd}
          modalSizeLg={props.sizeLg}
          modalSizeXl={props.sizeXl}
          shape={shape}
        >
          {props.children}
        </ModalElement>
      </Overlay>
    </CSSTransition>
  )
}

export default Modal
