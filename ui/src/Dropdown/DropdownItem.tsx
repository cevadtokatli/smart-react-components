import { ContentElement, JSXElementProps, PaletteProp, SetState } from '@smart-react-components/core/types'
import React from 'react'
import WaveEffect from '../WaveEffect'
import DropdownItemElement from '../components/Dropdown/DropdownItemElement'

export interface Props {
  children: ContentElement
  elementProps?: JSXElementProps
  isActive?: boolean
  isDisabled?: boolean
  onClick?: (e: React.MouseEvent<HTMLElement>) => void
}

export interface PrivateProps {
  hasHover: boolean
  hasWaveEffect: boolean
  isOutline: boolean
  isSoft: boolean
  palette: PaletteProp
  setStatus: SetState<boolean>
  waveEffectPalette: PaletteProp
}

const DropdownItem: React.FC<Props> = ({
  elementProps = {},
  isActive = false,
  ...props
}) => {
  const privateProps = props as any as PrivateProps

  const isClicked = React.useRef(false)

  const handleOnClick = (e: React.MouseEvent<HTMLElement>) => {
    if (isClicked.current || props.isDisabled) {
      return
    }

    isClicked.current = true

    props.onClick?.(e)

    if (!e.defaultPrevented || e.target instanceof HTMLAnchorElement) {
      privateProps.setStatus(false)
    } else {
      isClicked.current = false
    }
  }

  const content = (
    <DropdownItemElement
      cursor="$cursor.dropdown"
      hasHover={privateProps.hasHover}
      isActive={isActive}
      isDisabled={props.isDisabled}
      isHovered={false}
      isOutline={privateProps.isOutline}
      isSoft={privateProps.isSoft}
      palette={privateProps.palette}
      onClick={handleOnClick}
      {...elementProps}
    >
      {props.children}
    </DropdownItemElement>
  )

  return privateProps.hasWaveEffect ? <WaveEffect palette={privateProps.waveEffectPalette}>{content}</WaveEffect> : content
}

export default DropdownItem
