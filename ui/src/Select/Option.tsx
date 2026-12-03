import { ContentElement, PaletteProp, SetState } from '@smart-react-components/core/types'
import React from 'react'
import DropdownItemElement from '../components/Dropdown/DropdownItemElement'
import { FormValue } from '../types'
import WaveEffect from '../WaveEffect'

export interface Props {
  children: ContentElement
  isDisabled?: boolean
  value: FormValue
}

export interface PrivateProps {
  active: FormValue | FormValue[]
  cursorKey: string
  hasHover: boolean
  hasWaveEffect: boolean
  hovered: FormValue
  isDisabled: boolean
  isEmbedded: boolean
  isOutline: boolean
  isSoft: boolean
  palette: PaletteProp
  setActive: SetState<FormValue | FormValue[]>
  setHovered: SetState<FormValue>
  waveEffectPalette: PaletteProp
}

const Option: React.FC<Props> = props => {
  const privateProps = props as any as PrivateProps

  const handleOnClick = () => {
    if (props.isDisabled ?? privateProps.isDisabled) {
      return
    }

    if (!Array.isArray(privateProps.active)) {
      privateProps.setActive(props.value)
    } else {
      if (!privateProps.active.includes(props.value)) {
        privateProps.setActive([...privateProps.active, props.value])
      } else {
        privateProps.setActive(privateProps.active.filter(i => i !== props.value))
      }
    }
  }

  const isActive = () => !Array.isArray(privateProps.active) ? (props.value !== null && props.value === privateProps.active) : privateProps.active.includes(props.value)

  const isHovered = () => privateProps.hovered !== undefined && privateProps.hovered === props.value

  const content = (
    <DropdownItemElement
      cursor={`$cursor.${privateProps.cursorKey}`}
      hasHover={privateProps.hasHover}
      isActive={isActive()}
      isDisabled={props.isDisabled ?? privateProps.isDisabled}
      isHovered={isHovered()}
      isOutline={privateProps.isOutline}
      isSoft={privateProps.isSoft}
      palette={privateProps.palette}
      onClick={handleOnClick}
      {...(privateProps.setHovered && !(props.isDisabled ?? privateProps.isDisabled)) && { onMouseEnter: () => privateProps.setHovered(props.value) }}
    >
      {props.children}
    </DropdownItemElement>
  )

  return privateProps.hasWaveEffect ? <WaveEffect palette={privateProps.waveEffectPalette}>{content}</WaveEffect> : content
}

Option.displayName = 'Option'

export default Option
