import Div from '@smart-react-components/core/Element/Div'
import extractElementProps from '@smart-react-components/core/element-props'
import clickEvents, { ClickEvents } from '@smart-react-components/core/element-props/click-events'
import intrinsicStyledCoreProps from '@smart-react-components/core/element-props/intrinsic-styled-core-props'
import useChangeEffect from '@smart-react-components/core/hooks/useChangeEffect'
import { Theme } from '@smart-react-components/core/theme'
import { ContentElement, Nullable } from '@smart-react-components/core/types'
import React from 'react'
import { StyledComponent, ThemeContext } from 'styled-components'
import ButtonAddon from './ButtonAddon'
import ButtonLoading from './ButtonLoading'
import ButtonElement from '../components/Button/ButtonElement'
import ButtonContent from '../components/Button/ButtonContent'
import useAddons from '../hooks/useAddons'
import { getWaveEffectPalette } from '../util/wave-effect'
import { ButtonGenericProps, ButtonType } from '../types/button'
import WaveEffect from '../WaveEffect'

export interface Props extends
  ButtonGenericProps<ContentElement>,
  ClickEvents {
  as?: string | StyledComponent<any, any>
  type?: ButtonType
}

const Button = React.forwardRef<HTMLElement, Props>((
  {
    elementProps = {},
    hasHover = true,
    hasWaveEffect = true,
    palette = 'primary',
    shape = 'rectangle',
    size = 'medium',
    ...props
  },
  forwardRef
) => {
  const theme = React.useContext(ThemeContext) as Theme

  const { leftAddon, rightAddon } = useAddons({
    Component: ButtonAddon,
    leftAddon: props.leftAddon,
    rightAddon: props.rightAddon,
    props: {
      hasHover,
      hasWaveEffect,
      isOutline: props.isOutline,
      isSoft: props.isSoft,
      palette,
      shape,
      size,
      sizeSm: props.sizeSm,
      sizeMd: props.sizeMd,
      sizeLg: props.sizeLg,
      sizeXl: props.sizeXl,
      waveEffectPalette: props.waveEffectPalette,
    },
  })

  const waveEffectPalette = React.useMemo(() => getWaveEffectPalette(props, theme.$.vars.isDarkMode), [palette, props.isOutline, props.isSoft, props.isLink, props.waveEffectPalette, theme.$.vars.isDarkMode])

  const getLoadingEl = () => {
    if (!props.loading) {
      return null
    }

    const loadingProps = {
      isOutline: props.isOutline,
      isSoft: props.isSoft,
      palette,
      status: props.isLoading,
    }

    if (props.loading.type?.displayName === 'SRCLoading') {
      return React.cloneElement(props.loading, loadingProps)
    }

    return <ButtonLoading {...loadingProps}>{props.loading}</ButtonLoading>
  }

  const [loadingEl, setLoadingEl] = React.useState<Nullable<React.JSX.Element>>(() => getLoadingEl())

  useChangeEffect(() => {
    setLoadingEl(getLoadingEl())
  }, [props.loading, props.isLoading])

  const applyIntrinsicStyledCoreProps = () => ({
    ...extractElementProps(props, [intrinsicStyledCoreProps]),
    ...(props.hasSpace && {
      margin: `$size.button.${size}.margin.y $size.button.${size}.margin.x`,
      ...(props.sizeSm && { marginSm: `$size.button.${props.sizeSm}.margin.y $size.button.${props.sizeSm}.margin.x` }),
      ...(props.sizeMd && { marginMd: `$size.button.${props.sizeMd}.margin.y $size.button.${props.sizeMd}.margin.x` }),
      ...(props.sizeLg && { marginLg: `$size.button.${props.sizeLg}.margin.y $size.button.${props.sizeLg}.margin.x` }),
      ...(props.sizeXl && { marginXl: `$size.button.${props.sizeXl}.margin.y $size.button.${props.sizeXl}.margin.x` }),
    }),
  })

  const hasButtonContainer = leftAddon?.props?.isSeparated || rightAddon?.props?.isSeparated

  let Element = (
    <ButtonElement
      {...elementProps}
      {...((!props.isDisabled && !props.isLoading) && extractElementProps(props, [clickEvents]))}
      {...(!hasButtonContainer && applyIntrinsicStyledCoreProps())}
      {...(props.as && { as: props.as })}
      buttonSize={size}
      buttonSizeSm={props.sizeSm}
      buttonSizeMd={props.sizeMd}
      buttonSizeLg={props.sizeLg}
      buttonSizeXl={props.sizeXl}
      hasButtonContainer={hasButtonContainer}
      hasHover={hasHover}
      hasLeftAddon={!!leftAddon}
      hasRightAddon={!!rightAddon}
      hasSeparatedLeftAddon={!!leftAddon?.props?.isSeparated}
      hasSeparatedRightAddon={!!rightAddon?.props?.isSeparated}
      isActive={props.isActive}
      isBlock={props.isBlock}
      isDisabled={props.isDisabled}
      isFixedSize={props.isFixedSize}
      isLink={props.isLink}
      isLoading={props.isLoading}
      isSoft={props.isSoft}
      isOutline={props.isOutline}
      palette={palette}
      ref={forwardRef as React.ForwardedRef<HTMLButtonElement>}
      shape={shape}
      type={props.type}
    >
      { loadingEl && loadingEl }
      { (leftAddon && !leftAddon.props.isSeparated) && leftAddon }
      <ButtonContent>{props.children}</ButtonContent>
      { (rightAddon && !rightAddon.props.isSeparated) && rightAddon }
    </ButtonElement>
  )

  if (hasWaveEffect) {
    Element = <WaveEffect palette={waveEffectPalette}>{Element}</WaveEffect>
  }

  if (hasButtonContainer) {
    Element = (
      <Div
        {...applyIntrinsicStyledCoreProps()}
        display={props.isBlock ? 'flex' : 'inline-flex'}
      >
        { leftAddon?.props?.isSeparated && leftAddon }
        { Element }
        { rightAddon?.props?.isSeparated && rightAddon }
      </Div>
    )
  }

  return Element
})

export default Button
