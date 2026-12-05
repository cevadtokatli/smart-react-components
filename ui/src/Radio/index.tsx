import extractElementProps from '@smart-react-components/core/element-props'
import intrinsicStyledCoreProps, { IntrinsicStyledCoreProps } from '@smart-react-components/core/element-props/intrinsic-styled-core-props'
import { ContentElement, PaletteProp, Partial, ResponsiveProp, SetState, SizeProp } from '@smart-react-components/core/types'
import React from 'react'
import FormInlineLabel from '../components/Form/FormInlineLabel'
import HiddenInput from '../components/Form/HiddenInput'
import RadioElement from '../components/Radio/RadioElement'
import { FormValue, OrderPosition } from '../types'

export { OrderPosition as Position } from '../types'

export interface Props<T extends FormValue = FormValue> extends
  Partial<ResponsiveProp<'size', SizeProp>>,
  IntrinsicStyledCoreProps {
  active?: T
  isBlock?: boolean
  isDisabled?: boolean
  isOutline?: boolean
  isRequired?: boolean
  isSoft?: boolean
  label?: ContentElement
  name?: string
  palette?: PaletteProp
  position?: OrderPosition
  setActive?: SetState<T>
  template?: React.JSX.Element
  value: T
}

const Radio = React.forwardRef<HTMLInputElement, Props<FormValue>>((
  {
    palette = 'primary',
    position = OrderPosition.RIGHT,
    size = 'medium',
    template = <RadioElement />,
    ...props
  },
  forwardRef
) => {
  const handleOnChange = () => {
    if (!props.isDisabled) {
      props.setActive(props.value)
    }
  }

  const input = (
    <HiddenInput
      checked={props.value === props.active}
      onChange={handleOnChange}
      ref={forwardRef}
      type="radio"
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
        children: (
          <>
            {input}
            {template.props.children}
          </>
        ),
        isChecked: props.value === props.active,
        isOutline: props.isOutline,
        isSoft: props.isSoft,
        palette,
        radioSize: size,
        radioSizeSm: props.sizeSm,
        radioSizeMd: props.sizeMd,
        radioSizeLg: props.sizeLg,
        radioSizeXl: props.sizeXl,
      }) }
      { props.label && <span>{props.label}</span> }
    </FormInlineLabel>
  )
})

export default Radio as <T extends FormValue = FormValue>(
  props: Props<T> & React.RefAttributes<HTMLInputElement>
) => React.ReactElement | null
