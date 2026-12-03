import Div from '@smart-react-components/core/Element/Div'
import React from 'react'
import { Theme } from '@smart-react-components/core/theme'
import { SizeProp } from '@smart-react-components/core/types'
import styled from 'styled-components'
import PickerElement, { Props as PickerElementProps } from './PickerElement'

interface Props extends PickerElementProps {
  bgElRef: React.MutableRefObject<HTMLDivElement>
  children: React.JSX.Element
}

interface PrivateProps extends Props {
  getColorPickerSize: (v: SizeProp, t: Theme) => string
}

export default styled(PickerElement).attrs<PrivateProps>(({ bgElRef, children }) => ({
  children: (
    <div className="src-color-picker-major-picker-bg" ref={bgElRef}>
      <Div
        background="linear-gradient(to right, rgba(255,255,255,1), rgba(255,255,255,0))"
      >
        <Div
          background="linear-gradient(to top, rgba(0,0,0,1), rgba(0,0,0,0))"
          boxShadow="0 0 3px rgba(0,0,0,.3) inset"
        >
          {children}
        </Div>
      </Div>
    </div>
  ),
  getColorPickerSize: (v, t) => `
    height: ${t.$.size.colorPicker[v].majorPickerSize};
    width: ${t.$.size.colorPicker[v].majorPickerSize};
  `,
}))<Props>``
