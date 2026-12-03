import A from '@smart-react-components/core/Element/A'
import { Theme } from '@smart-react-components/core/theme'
import useLink, { LinkProps } from '@smart-react-components/router/hooks/useLink'
import React from 'react'
import { useTheme } from 'styled-components'
import WaveEffect from '../WaveEffect'
import { PrivateProps as BreadcrumbItemPrivateProps } from './BreadcrumbItem'
import BreadcrumbItemElement from '../components/Breadcrumb/BreadcrumbItemElement'
import { getWaveEffectPalette } from '../util/wave-effect'

export interface Props extends LinkProps {}

const BreadcrumbLink: React.FC<Props> = ({
    isExact = true,
  ...props
}) => {
  const privateProps = props as any as BreadcrumbItemPrivateProps

  const theme = useTheme() as Theme

  const waveEffectPalette = React.useMemo(() => getWaveEffectPalette(props, theme.$.vars.isDarkMode), [privateProps.palette, privateProps.isOutline, privateProps.isSoft, privateProps.waveEffectPalette, theme.$.vars.isDarkMode])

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
  const El = privateProps.hasWaveEffect ? <WaveEffect palette={waveEffectPalette}>{AnchorEl}</WaveEffect> : AnchorEl

  return (
    <BreadcrumbItemElement
      isActive={isActive}
      isDisabled={props.isDisabled}
      isOutline={privateProps.isOutline}
      isSoft={privateProps.isSoft}
      palette={privateProps.palette}
      separator={privateProps.separator}
      shape={privateProps.shape}
    >
      {El}
    </BreadcrumbItemElement>
  )
}

export default BreadcrumbLink
