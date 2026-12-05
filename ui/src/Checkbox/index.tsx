import extractElementProps from '@smart-react-components/core/element-props'
import intrinsicStyledCoreProps, { IntrinsicStyledCoreProps } from '@smart-react-components/core/element-props/intrinsic-styled-core-props'
import { ContentElement, PaletteProp, Partial, ResponsiveProp, SetState, ShapeProp, SizeProp } from '@smart-react-components/core/types'
import React from 'react'
import FormInlineLabel from '../components/Form/FormInlineLabel'
import HiddenInput from '../components/Form/HiddenInput'
import { FormValue, OrderPosition } from '../types'
import CheckboxElement from '../components/Checkbox/CheckboxElement'

export { OrderPosition as Position } from '../types'

export interface Props<T extends FormValue = FormValue> extends
  Partial<ResponsiveProp<'size', SizeProp>>,
  IntrinsicStyledCoreProps {
  active?: T[]
  isBlock?: boolean
  isChecked?: boolean
  isIndeterminate?: boolean
  isDisabled?: boolean
  isOutline?: boolean
  isRequired?: boolean
  isSoft?: boolean
  label?: ContentElement
  name?: string
  palette?: PaletteProp
  position?: OrderPosition
  setActive?: SetState<T[]>
  setChecked?: SetState<boolean>
  shape?: ShapeProp
  template?: React.JSX.Element
  value?: T
}

const Checkbox = React.forwardRef<HTMLInputElement, Props<FormValue>>((
  {
    palette = 'primary',
    position = OrderPosition.RIGHT,
    shape = 'rectangle',
    size = 'medium',
    template = <CheckboxElement />,
    ...props
  }, forwardRef) => {
  const isChecked = React.useMemo(() => {
    if (props.setChecked) {
      return props.isChecked
    }

    if (props.setActive) {
      return typeof props.active.find(v => v === props.value) !== 'undefined'
    }

    return false
  }, [props.active, props.isChecked])

  const handleOnChange = () => {
    if (!props.isDisabled) {
      if (props.setChecked) {
        props.setChecked(!props.isChecked)
      } else if (props.setActive) {
        if (!props.active.includes(props.value)) {
          props.setActive([...props.active, props.value])
        } else {
          props.setActive(props.active.filter(item => item !== props.value))
        }
      }
    }
  }

  const input = (
    <HiddenInput
      checked={isChecked}
      onChange={handleOnChange}
      ref={forwardRef}
      type="checkbox"
      {...(props.isDisabled && { disabled: true })}
      {...(props.isRequired && { required: true })}
      {...(props.name && { name: props.name })}
    />
  )

  return (
    <FormInlineLabel
      formSize={size}
      formSizeSm={props.sizeSm}
      formSizeMd={props.sizeMd}
      formSizeLg={props.sizeLg}
      formSizeXl={props.sizeXl}
      isBlock={props.isBlock}
      isDisabled={props.isDisabled}
      labelPosition={position}
      palette={palette}
      {...extractElementProps(props, [intrinsicStyledCoreProps])}
    >
      { React.cloneElement(template, {
        checkboxSize: size,
        checkboxSizeSm: props.sizeSm,
        checkboxSizeMd: props.sizeMd,
        checkboxSizeLg: props.sizeLg,
        checkboxSizeXl: props.sizeXl,
        children: (
          <>
            {input}
            {template.props.children}
          </>
        ),
        isChecked,
        isDisabled: props.isDisabled,
        isIndeterminate: props.isIndeterminate,
        isOutline: props.isOutline,
        isSoft: props.isSoft,
        palette,
        shape,
      }) }
      { props.label && <span>{props.label}</span> }
    </FormInlineLabel>
  )
})

export default Checkbox as <T extends FormValue = FormValue>(
  props: Props<T> & React.RefAttributes<HTMLInputElement>
) => React.ReactElement | null
