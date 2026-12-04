import Div from '@smart-react-components/core/Element/Div'
import { StyledProps } from '@smart-react-components/core/styled-props'
import { Theme } from '@smart-react-components/core/theme'
import { ResponsiveProp, SizeProp } from '@smart-react-components/core/types'
import styled from 'styled-components'

interface Props extends
  StyledProps,
  ResponsiveProp<'badgeListSize', SizeProp> {
  hasSpace: boolean
}

interface PrivateProps extends Props {
  getBadgeListSize: (v: SizeProp, t: Theme) => string
}

export default styled(Div).attrs<PrivateProps>(({ hasSpace }) => ({
  getBadgeListSize: (v, t) => `
    ${hasSpace
      ? `
        margin: -${t.$.size.badge[v].margin.y} -${t.$.size.badge[v].margin.x};
      `
      : ''
    }
  `,
}))<Props>`
  align-items: center;
  display: inline-flex;
  flex-wrap: wrap;
`
