import { Property, Resize } from '@smart-react-components/core/styled-props/css-properties'
import { addEventListener, debounce, removeEventListener } from '@smart-react-components/core/util/dom'
import React from 'react'
import Input, { Props as InputProps } from '../Input'
import InputElement from '../components/Input/InputElement'

export interface Props extends Omit<InputProps, 'type'> {
  areaMaxHeight?: number
  areaMinHeight?: number
  resize?: Property<Resize>
}

const Textarea = React.forwardRef<HTMLInputElement, Props>(({
    areaMaxHeight = 350,
    areaMinHeight = 150,
    containerProps = {},
    hasBorder = true,
    inputProps = {},
    isBlock = true,
    isOutline = true,
    palette = 'primary',
    resize = 'none',
    shape = 'rectangle',
    size = 'medium',
    template = <InputElement as="textarea" />,
    ...props
  },
  forwardRef
) => {
  const ref = React.useRef<HTMLInputElement>(null)

  const calculateHeight = () => {
    const el = ((forwardRef ?? ref) as React.RefObject<HTMLElement>).current

    if (!el) {
      return
    }

    el.style.height = 'auto'

    let height = el.scrollHeight + 5

    if (height < areaMinHeight) {
      height = areaMinHeight
    } else if (areaMaxHeight > -1 && height > areaMaxHeight) {
      height = areaMaxHeight
    }

    el.style.height = `${height}px`
  }

  React.useEffect(() => {
    if (areaMaxHeight > -1 || areaMinHeight > -1) {
      const calculateHeightDebounce = debounce(calculateHeight)

      addEventListener(window, ['resize'], calculateHeightDebounce)

      return () => {
        removeEventListener(window, ['resize'], calculateHeightDebounce)
      }
    }
  }, [areaMaxHeight, areaMinHeight])

  React.useEffect(() => {
    if (areaMaxHeight > -1 || areaMinHeight > -1) {
      calculateHeight()
    }
  }, [props.value, areaMaxHeight, areaMinHeight])

  return (
    <Input
      {...props}
      containerProps={containerProps}
      hasBorder={hasBorder}
      inputProps={inputProps}
      isBlock={isBlock}
      isOutline={isOutline}
      palette={palette}
      ref={forwardRef ?? ref}
      shape={shape}
      size={size}
      template={React.cloneElement(template, { resize })}
    />
  )
})

export default Textarea
