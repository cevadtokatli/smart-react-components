import { render } from '@testing-library/react'
import React from 'react'
import StrongElement from './Strong'

describe('<Strong />', () => {
  it('should render strong element', () => {
    const screen = render(<StrongElement />)
    expect(screen.container.querySelector('strong')).toBeTruthy()
  })
})
