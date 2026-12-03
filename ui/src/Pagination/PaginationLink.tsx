import A from '@smart-react-components/core/Element/A'
import useLink, { LinkProps } from '@smart-react-components/router/hooks/useLink'
import React from 'react'
import WaveEffect from '../WaveEffect'
import { PrivateProps as PaginationItemPrivateProps } from './PaginationItem'
import PaginationItemElement from '../components/Pagination/PaginationItemElement'

export interface Props extends LinkProps {
  isActive?: boolean
}

const PaginationLink: React.FC<Props> = ({
  isExact = true,
  ...props
}) => {
  const privateProps = props as any as PaginationItemPrivateProps

  const { children, handleOnClick, isActive, to } = useLink({
    children: props.children,
    isDisabled: props.isDisabled,
    isExact,
    onClick: null,
    path: props.path,
    to: props.to,
  })

  const AnchorEl = (
    <A
      {...props.elementProps}
      href={to}
      onClick={handleOnClick}
    >
      {children}
    </A>
  )
  const El = privateProps.hasWaveEffect ? <WaveEffect palette={privateProps.waveEffectPalette}>{AnchorEl}</WaveEffect> : AnchorEl

  return (
    <PaginationItemElement
      isActive={props.isActive ?? isActive}
      isDisabled={props.isDisabled}
      isFixedSize={privateProps.isFixedSize}
      isOutline={privateProps.isOutline}
      isSoft={privateProps.isSoft}
      palette={privateProps.palette}
      shape={privateProps.shape}
    >
      {El}
    </PaginationItemElement>
  )
}

export default PaginationLink
