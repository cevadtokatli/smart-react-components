import Div from '@smart-react-components/core/Element/Div'
import React from 'react'
import styled from 'styled-components'

export default styled(Div).attrs<{ children?: React.ReactNode }>(({ children }) => ({
  ...(!children && { children: <>&nbsp;</>, userSelect: 'none' }),
}))``
