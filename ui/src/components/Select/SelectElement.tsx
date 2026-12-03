import { Theme } from '@smart-react-components/core/theme'
import { SizeProp } from '@smart-react-components/core/types'
import styled from 'styled-components'
import InputElement, { Props } from '../Input/InputElement'
import { toCSSValue } from '../../util/css'

interface PrivateProps extends Props {
  getInputSize: (v: SizeProp, t: Theme) => string
}

export default styled(InputElement).attrs<PrivateProps>({
  as: 'div',
  getInputSize: (v, t) => `
    font-size: ${t.$.size.input[v].fontSize};

    > div {
      margin: ${toCSSValue(t.$.size.input[v].padding.y)((v: number) => v / 2)} ${toCSSValue(t.$.size.input[v].padding.x)((v: number) => v / 2)};
      padding: ${toCSSValue(t.$.size.input[v].padding.y)((v: number) => v / 2)} ${toCSSValue(t.$.size.input[v].padding.x)((v: number) => v / 2)};
    }
  `,
  isInput: false,
})<Props>`
  display: block;
`
