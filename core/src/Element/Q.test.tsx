import { render } from '@testing-library/react'
import React from 'react'
import QElement from './Q'

describe('<Q />', () => {
  it('should render q element', () => {
    const screen = render(<QElement />)
    expect(screen.container.querySelector('q')).toBeTruthy()
  })
})
