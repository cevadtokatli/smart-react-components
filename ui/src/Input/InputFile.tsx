import Div from '@smart-react-components/core/Element/Div'
import extractElementProps from '@smart-react-components/core/element-props'
import intrinsicStyledCoreProps, { IntrinsicStyledCoreProps } from '@smart-react-components/core/element-props/intrinsic-styled-core-props'
import { ContentElement, PaletteProp, Partial, ResponsiveProp, SetState, ShapeProp, SizeProp } from '@smart-react-components/core/types'
import React from 'react'
import FormBlockLabel from '../components/Form/FormBlockLabel'
import useAddons from '../hooks/useAddons'
import InputFileTemplate from '../components/Input/InputFileTemplate'
import HiddenInput from '../components/Form/HiddenInput'
import InputWrapper from '../components/Input/InputWrapper'
import useInputMethods from '../hooks/useInputMethods'
import InputAddon from './InputAddon'

export interface Props<T extends File | File[] | null = File | File[] | null> extends
  Partial<ResponsiveProp<'size', SizeProp>>,
  IntrinsicStyledCoreProps {
  accept?: string
  hasBorder?: boolean
  isBlock?: boolean
  isDisabled?: boolean
  isRequired?: boolean
  isOutline?: boolean
  isSoft?: boolean
  label?: ContentElement
  leftAddon?: ContentElement
  palette?: PaletteProp
  placeholder?: string
  rightAddon?: ContentElement
  setValue: SetState<T>
  shape?: ShapeProp
  template?: React.JSX.Element
  value: T
}

const InputFile = React.forwardRef<HTMLInputElement, Props>((
  {
    hasBorder = true,
    isBlock = true,
    isOutline = true,
    palette = 'primary',
    shape = 'rectangle',
    size = 'medium',
    template = <InputFileTemplate />,
    ...props
  },
  forwardRef
) => {
  const ref = React.useRef<HTMLInputElement>(null)

  const { handleOnBlur, handleOnFocus, isFocused } = useInputMethods({
    isDisabled: props.isDisabled,
    isReadOnly: false,
  })

  const { leftAddon, rightAddon } = useAddons({
    Component: InputAddon,
    leftAddon: props.leftAddon,
    rightAddon: props.rightAddon,
    props: {
      cursorKey: 'inputFile',
      hasBorder,
      isDisabled: props.isDisabled,
      isFocused,
      isOutline,
      isSoft: props.isSoft,
      palette,
      shape,
      size,
      sizeSm: props.sizeSm,
      sizeMd: props.sizeMd,
      sizeLg: props.sizeLg,
      sizeXl: props.sizeXl,
    },
  })

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (props.isDisabled) {
      return
    }

    if (!Array.isArray(props.value)) {
      setValue(e.target.files[0])
    } else {
      setValue([...props.value, ...e.target.files].filter(i => !!i))
    }
  }

  const setValue = (value: File | File[]) => {
    if (!value || (value as File[]).length === 0) {
      const el = ((forwardRef ?? ref) as React.RefObject<HTMLInputElement>).current
      el.value = ''
    }

    props.setValue(value)
  }

  return (
    <FormBlockLabel
      {...extractElementProps(props, [intrinsicStyledCoreProps])}
      cursorKey="inputFile"
      formSize={size}
      formSizeSm={props.sizeSm}
      formSizeMd={props.sizeMd}
      formSizeLg={props.sizeLg}
      formSizeXl={props.sizeXl}
      isBlock={isBlock}
      isDisabled={props.isDisabled}
      palette={palette}
    >
      { props.label && <span>{props.label}</span> }
      <Div
        display="flex"
        flex="1 1 auto"
      >
        { leftAddon?.props?.isSeparated && leftAddon }
        <InputWrapper
          hasBorder={hasBorder}
          hasSeparatedLeftAddon={leftAddon?.props?.isSeparated}
          hasSeparatedRightAddon={rightAddon?.props?.isSeparated}
          isDisabled={props.isDisabled}
          isFocused={isFocused}
          isOutline={isOutline}
          isSoft={props.isSoft}
          palette={palette}
          shape={shape}
        >
          { (leftAddon && !leftAddon?.props?.isSeparated) && leftAddon }
          { React.cloneElement(template, {
            children: (
              <>
                <HiddenInput
                  {...(props.accept && { accept: props.accept })}
                  {...(props.isDisabled && { disabled: true })}
                  {...(props.isRequired && { required: true })}
                  multiple={Array.isArray(props.value)}
                  onBlur={handleOnBlur}
                  onChange={handleOnChange}
                  onFocus={handleOnFocus}
                  ref={forwardRef ?? ref}
                  type="file"
                />
                {template.props.children}
              </>
            ),
            hasBorder,
            hasLeftAddon: !!leftAddon,
            hasRightAddon: !!rightAddon,
            inputSize: size,
            inputSizeSm: props.sizeSm,
            inputSizeMd: props.sizeMd,
            inputSizeLg: props.sizeLg,
            inputSizeXl: props.sizeXl,
            isDisabled: props.isDisabled,
            isFocused,
            isOutline,
            isSoft: props.isSoft,
            palette,
            placeholder: props.placeholder,
            setValue,
            shape,
            value: props.value,
          }) }
          { (rightAddon && !rightAddon?.props?.isSeparated) && rightAddon }
        </InputWrapper>
        { rightAddon?.props?.isSeparated && rightAddon }
      </Div>
    </FormBlockLabel>
  )
})

export default InputFile as <T extends File | File[] | null = File | File[] | null>(
  props: Props<T> & React.RefAttributes<HTMLInputElement>
) => React.ReactElement | null
