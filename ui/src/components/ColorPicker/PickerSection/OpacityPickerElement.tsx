import { Theme } from '@smart-react-components/core/theme'
import { SizeProp } from '@smart-react-components/core/types'
import Div from '@smart-react-components/core/Element/Div'
import React from 'react'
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
    <Div
      background="url('{media.opacityBackground}')"
    >
      <Div
        boxShadow="0 0 3px rgba(0,0,0,.3) inset"
        ref={bgElRef}
      >
        {children}
      </Div>
    </Div>
  ),
  getColorPickerSize: (v, t) => `
    height: ${t.$.size.colorPicker[v].majorPickerSize};
    width: ${t.$.size.colorPicker[v].minorPickerWidth};
  `,
}))<Props>``
