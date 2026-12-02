import { render } from '@testing-library/react'
import React from 'react'
import LegendElement from './Legend'

describe('<Legend />', () => {
  it('should render legend element', () => {
    const screen = render(<LegendElement />)
    expect(screen.container.querySelector('legend')).toBeTruthy()
  })
})
