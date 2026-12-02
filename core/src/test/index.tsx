import React from 'react'
import { ThemeProvider } from 'styled-components'
import createTheme from '../theme'

export const wrapTheme = (children: React.JSX.Element): React.JSX.Element => <ThemeProvider theme={createTheme()}>{children}</ThemeProvider>
