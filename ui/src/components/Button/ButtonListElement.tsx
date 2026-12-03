import Div from '@smart-react-components/core/Element/Div'
import { StyledProps } from '@smart-react-components/core/styled-props'
import { Theme } from '@smart-react-components/core/theme'
import { Partial, ResponsiveProp, ShapeProp, SizeProp } from '@smart-react-components/core/types'
import styled from 'styled-components'

export interface Props extends
  StyledProps,
  Partial<ResponsiveProp<'buttonSize', SizeProp>> {
  hasSpace?: boolean
  isBlock?: boolean
  isFixedSize?: boolean
  length?: number
  shape?: ShapeProp
}

export interface PrivateProps extends Props {
  getButtonSize: (v: SizeProp, t: Theme) => string
}

export default styled(Div).attrs<PrivateProps>(({ hasSpace }) => ({
  getButtonSize: (v, t) => `
    ${hasSpace
      ? `
        margin: -${t.$.size.button[v].margin.y} -${t.$.size.button[v].margin.x};
      `
      : ''
    }
  `,
}))<Props>(({ isBlock, length }: Props) => `
  align-items: center;
  display: flex;

  ${isBlock
    ? `
      > * {
        flex: 1 1 ${100 / length}%;
        width: ${100 / length}%;
      }
    `
    : `
      flex-wrap: wrap;
    `
  }
`)
