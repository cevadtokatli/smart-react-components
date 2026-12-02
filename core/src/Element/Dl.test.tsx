import { render } from '@testing-library/react'
import React from 'react'
import DlElement from './Dl'

describe('<Dl />', () => {
  it('should render dl element', () => {
    const screen = render(<DlElement />)
    expect(screen.container.querySelector('dl')).toBeTruthy()
  })
})
