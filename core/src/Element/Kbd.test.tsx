import { render } from '@testing-library/react'
import React from 'react'
import KbdElement from './Kbd'

describe('<Kbd />', () => {
  it('should render kbd element', () => {
    const screen = render(<KbdElement />)
    expect(screen.container.querySelector('kbd')).toBeTruthy()
  })
})
