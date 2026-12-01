import { render } from '@testing-library/react'
import React from 'react'
import DfnElement from './Dfn'

describe('<Dfn />', () => {
  it('should render dfn element', () => {
    const screen = render(<DfnElement />)
    expect(screen.container.querySelector('dfn')).toBeTruthy()
  })
})
