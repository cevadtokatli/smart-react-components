import React from 'react'
import Checkbox, { Props as CheckboxProps } from '../Checkbox'
import SwitchElement from '../components/Switch/SwitchElement'
import { FormValue, OrderPosition } from '../types'

export { OrderPosition as Position } from '../types'

export type Props<T extends FormValue = FormValue> = Omit<CheckboxProps<T>, 'shape'>

const Switch = React.forwardRef<HTMLInputElement, Props>((
  {
    palette = 'primary',
    position = OrderPosition.RIGHT,
    size = 'medium',
    template = <SwitchElement />,
    ...props
  },
  forwardRef
) => (
  <Checkbox
    {...props}
    palette={palette}
    position={position}
    size={size}
    template={template}
    ref={forwardRef}
  />
))

export default Switch as <T extends FormValue = FormValue>(
  props: Props<T> & React.RefAttributes<HTMLInputElement>
) => React.ReactElement | null
