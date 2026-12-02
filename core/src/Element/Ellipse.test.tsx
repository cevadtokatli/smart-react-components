import { render } from '@testing-library/react'
import React from 'react'
import EllipseElement from './Ellipse'

describe('<Ellipse />', () => {
  it('should render ellipse element', () => {
    const screen = render(<svg><EllipseElement /></svg>)
    expect(screen.container.querySelector('ellipse')).toBeTruthy()
  })
})
