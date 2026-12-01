import { render } from '@testing-library/react'
import React from 'react'
import RadialGradientElement from './RadialGradient'

describe('<RadialGradient />', () => {
  it('should render radialGradient element', () => {
    const screen = render(<svg><RadialGradientElement /></svg>)
    expect(screen.container.querySelector('radialGradient')).toBeTruthy()
  })
})
