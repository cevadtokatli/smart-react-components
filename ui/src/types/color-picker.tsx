import { Color, Nullable } from '@smart-react-components/core/types'
import { MutableRefObject } from 'react'

export enum ColorPickerFormat {
  HEX,
  RGB,
  HSL,
}

export interface ConsoleRef {
  onDrag: (e: Event, value: Nullable<Color>) => void
}

export interface PickerProps {
  color: MutableRefObject<Color>
  onDrag: (e: Event, value: Nullable<Color>) => void
  onEnd: (onMove: (e: MouseEvent) => void, onEnd: () => void) => void
  onRef?: (v: PickerRef) => void
  onStart: (onMove: (e: MouseEvent) => void, onEnd: () => void) => void
}

export interface PickerRef {
  onChange: () => void
  onExternalDrag?: () => void
}
