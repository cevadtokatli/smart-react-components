import Div from '@smart-react-components/core/Element/Div'
import { StyledProps } from '@smart-react-components/core/styled-props'
import { Theme } from '@smart-react-components/core/theme'
import { ResponsiveProp, SizeProp } from '@smart-react-components/core/types'
import styled from 'styled-components'
import { toCSSValue } from '../../util/css'

interface Props extends
  StyledProps,
  ResponsiveProp<'inputSize', SizeProp> {
}

interface PrivateProps extends Props {
  getInputSize: (v: SizeProp, t: Theme) => string
}

export default styled(Div).attrs<PrivateProps>({
  getInputSize: (v, t) => `
    .src-input-addon {
      padding: 0; 

      > div {
        padding: 0 ${toCSSValue(t.$.size.input[v].padding.x)(v => v / 2)};
      }
    }
  `,
})<Props>`
  display: flex;
  flex: 1 1 auto;

  .src-input {
    -moz-appearance: textfield;

    &::-webkit-inner-spin-button,
    &::-webkit-outer-spin-button {
      margin: 0;
      -webkit-appearance: none;
    }
  }

  .src-input-addon {
    flex-direction: column;
    user-select: none;

    > div {
      display: flex;
      height: 50%;
      visibility: hidden;

      > svg {
        height: .65rem;
        width: .65rem;
      }

      &:active {
        opacity: .3;
      }
    }
  }

  &:hover .src-input-addon > div {
    visibility: visible;
  }
`
