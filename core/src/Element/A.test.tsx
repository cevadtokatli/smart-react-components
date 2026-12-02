import { render } from '@testing-library/react'
import React from 'react'
import AElement from './A'

describe('<A />', () => {
  it('should render a element', () => {
    const screen = render(<AElement />)
    expect(screen.container.querySelector('a')).toBeTruthy()
  })
})
