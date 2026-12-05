import extractElementProps from '@smart-react-components/core/element-props'
import intrinsicStyledCoreProps, { IntrinsicStyledCoreProps } from '@smart-react-components/core/element-props/intrinsic-styled-core-props'
import { PaletteProp, Partial, ResponsiveProp, SetState, SizeProp } from '@smart-react-components/core/types'
import React from 'react'
import FormGroup from '../components/Form/FormGroup'
import { FormValue, OrderPosition } from '../types'

export { OrderPosition as Position } from '../types'

export interface Props<T extends FormValue = FormValue> extends
  Partial<ResponsiveProp<'size', SizeProp>>,
  IntrinsicStyledCoreProps {
  active: T
  children: React.JSX.Element[]
  isBlock?: boolean
  isOutline?: boolean
  isRequired?: boolean
  isSoft?: boolean
  name?: string
  palette?: PaletteProp
  position?: OrderPosition
  setActive: SetState<T>
  template?: React.JSX.Element
}

const RadioGroup = <T extends FormValue = FormValue>(props: Props<T>) => (
  <FormGroup
    isBlock={props.isBlock}
    {...extractElementProps(props, [intrinsicStyledCoreProps])}
  >
    { props.children.map((item, idx) => React.cloneElement(item, {
      key: item.key ?? idx,
      active: props.active,
      isBlock: props.isBlock,
      isOutline: props.isOutline,
      isRequired: props.isRequired,
      isSoft: props.isSoft,
      name: props.name,
      palette: props.palette,
      position: props.position,
      setActive: props.setActive,
      template: props.template,
      ...item.props,
    })) }
  </FormGroup>
)

export default RadioGroup
