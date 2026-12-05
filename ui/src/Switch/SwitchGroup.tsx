import React from 'react'
import CheckboxGroup, { Props as CheckboxGroupProps } from '../Checkbox/CheckboxGroup'
import { FormValue } from '../types'

export { OrderPosition as Position } from '../types'

export type Props<T extends FormValue = FormValue> = Omit<CheckboxGroupProps<T>, 'shape'>

const SwitchGroup: <T extends FormValue = FormValue>(props: Props<T>) => React.JSX.Element = CheckboxGroup

export default SwitchGroup
