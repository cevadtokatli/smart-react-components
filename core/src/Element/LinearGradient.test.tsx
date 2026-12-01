import { render } from '@testing-library/react'
import React from 'react'
import LinearGradientElement from './LinearGradient'

describe('<LinearGradient />', () => {
  it('should render linearGradient element', () => {
    const screen = render(<svg><LinearGradientElement /></svg>)
    expect(screen.container.querySelector('linearGradient')).toBeTruthy()
  })
})
