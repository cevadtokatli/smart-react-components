import { render } from '@testing-library/react'
import React from 'react'
import PatternElement from './Pattern'

describe('<Pattern />', () => {
  it('should render pattern element', () => {
    const screen = render(<svg><PatternElement /></svg>)
    expect(screen.container.querySelector('pattern')).toBeTruthy()
  })
})
