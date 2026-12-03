import { Theme } from '@smart-react-components/core/theme'
import { SizeProp } from '@smart-react-components/core/types'
import styled from 'styled-components'
import PickerElement, { Props } from './PickerElement'

interface PrivateProps extends Props {
  getColorPickerSize: (v: SizeProp, t: Theme) => string
}

export default styled(PickerElement).attrs<PrivateProps>({
  getColorPickerSize: (v, t) => `
    height: ${t.$.size.colorPicker[v].majorPickerSize};
    width: ${t.$.size.colorPicker[v].minorPickerWidth};
  `,
})`
  background: linear-gradient(to bottom, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  box-shadow: 0 0 3px rgba(0,0,0,.3) inset;
`
