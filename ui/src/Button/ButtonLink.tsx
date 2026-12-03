import { ContentElement } from '@smart-react-components/core/types'
import useLink from '@smart-react-components/router/hooks/useLink'
import React from 'react'
import Button from './'
import { ButtonGenericProps } from '../types/button'

export interface Props extends ButtonGenericProps<ContentElement> {
  to: string
}

const ButtonLink = React.forwardRef<HTMLAnchorElement, Props>((
  {
    elementProps = {},
    hasHover = true,
    hasWaveEffect = true,
    isLink = true,
    palette = 'primary',
    shape = 'rectangle',
    size = 'medium',
    ...props
  },
  forwardRef
) => {
  const { children, handleOnClick, to } = useLink({
    children: props.children,
    isDisabled: props.isDisabled,
    to: props.to,
  })

  return (
    <Button
      {...props}
      as="a"
      elementProps={{
        ...elementProps,
        href: to,
        textDecoration: 'none',
      }}
      hasHover={hasHover}
      hasWaveEffect={hasWaveEffect}
      isLink={isLink}
      ref={forwardRef}
      palette={palette}
      shape={shape}
      size={size}
      onClick={handleOnClick}
    >
      {children}
    </Button>
  )
})

export default ButtonLink
