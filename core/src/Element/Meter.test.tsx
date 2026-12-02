import { render } from '@testing-library/react'
import React from 'react'
import MeterElement from './Meter'

describe('<Meter />', () => {
  it('should render meter element', () => {
    const screen = render(<MeterElement />)
    expect(screen.container.querySelector('meter')).toBeTruthy()
  })
})
