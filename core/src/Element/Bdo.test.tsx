import { render } from '@testing-library/react'
import React from 'react'
import BdoElement from './Bdo'

describe('<Bdo />', () => {
  it('should render bdo element', () => {
    const screen = render(<BdoElement />)
    expect(screen.container.querySelector('bdo')).toBeTruthy()
  })
})
