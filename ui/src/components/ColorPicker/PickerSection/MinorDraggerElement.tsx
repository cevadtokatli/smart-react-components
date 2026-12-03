import { Theme } from '@smart-react-components/core/theme'
import { SizeProp } from '@smart-react-components/core/types'
import styled from 'styled-components'
import DraggerElement, { Props } from './DraggerElement'

interface PrivateProps extends Props {
  getColorPickerSize: (v: SizeProp, t: Theme) => string
}

export default styled(DraggerElement).attrs<PrivateProps>({
  getColorPickerSize: (v, t) => `
    height: ${t.$.size.colorPicker[v].minorDraggerSize};
    width: ${t.$.size.colorPicker[v].minorDraggerSize};
  `,
})<Props>``
