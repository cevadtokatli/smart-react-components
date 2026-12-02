import { render } from '@testing-library/react'
import React from 'react'
import RpElement from './Rp'

describe('<Rp />', () => {
  it('should render rp element', () => {
    const screen = render(<RpElement />)
    expect(screen.container.querySelector('rp')).toBeTruthy()
  })
})
