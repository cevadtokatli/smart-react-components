import Div from '@smart-react-components/core/Element/Div'
import { StyledProps } from '@smart-react-components/core/styled-props'
import { Theme } from '@smart-react-components/core/theme'
import { PaletteProp, ResponsiveProp, SizeProp } from '@smart-react-components/core/types'
import styled from 'styled-components'
import PopoverArrow from '../Popover/PopoverArrow'
import { generateCSSTransitionClasses } from '../../util/popover'

interface Props extends
  StyledProps,
  ResponsiveProp<'tooltipSize', SizeProp> {
  duration: number
  hasTransition: boolean
  isSoft: boolean
  palette: PaletteProp
}

interface PrivateProps extends Props {
  getTooltipSize: (v: SizeProp, t: Theme) => string
}

export default styled(Div).attrs<PrivateProps>({
  getTooltipSize: (v, t) => `
    font-size: ${t.$.size.tooltip[v].fontSize};
    padding: ${t.$.size.tooltip[v].padding.y} ${t.$.size.tooltip[v].padding.x};
  `,
})<Props>(({ theme, duration, hasTransition, isSoft, palette }) => `
  border-radius: ${theme.$.radius.tooltip};
  box-shadow: 0 0 10px 1px ${theme.$.palette[palette].tooltip?.shadow ?? theme.$.palette[palette].shadow};
  box-sizing: border-box;
  font-family: ${theme.$.fontFamily.tooltip};
  position: fixed;
  z-index: ${theme.$.zIndex.tooltip};

  ${!isSoft
    ? `
      background: ${theme.$.palette[palette].tooltip?.background ?? theme.$.palette[palette].main};
      color: ${theme.$.palette[palette].tooltip?.font ?? theme.$.palette[palette].font};
      fill: ${theme.$.palette[palette].tooltip?.font ?? theme.$.palette[palette].font};

      ${PopoverArrow} {
        fill: ${theme.$.palette[palette].tooltip?.background ?? theme.$.palette[palette].main};
        stroke: ${theme.$.palette[palette].tooltip?.background ?? theme.$.palette[palette].main};
      }
    `
    : `
      background: ${theme.$.palette[palette].tooltip?.soft?.background ?? theme.$.palette[palette].soft};
      color: ${theme.$.palette[palette].tooltip?.soft?.font ?? theme.$.palette[palette].softFont};
      fill: ${theme.$.palette[palette].tooltip?.soft?.font ?? theme.$.palette[palette].softFont};
      font-weight: ${theme.$.fontWeight.bold};

      ${PopoverArrow} {
        fill: ${theme.$.palette[palette].tooltip?.soft?.background ?? theme.$.palette[palette].soft};
        stroke: ${theme.$.palette[palette].tooltip?.soft?.background ?? theme.$.palette[palette].soft};
      }
    `
  }

  ${hasTransition ? generateCSSTransitionClasses('tooltip', duration) : ''}
`)
