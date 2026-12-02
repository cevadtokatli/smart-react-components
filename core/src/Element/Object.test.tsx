import { render } from '@testing-library/react'
import React from 'react'
import ObjectElement from './Object'

describe('<Object />', () => {
  it('should render object element', () => {
    const screen = render(<ObjectElement />)
    expect(screen.container.querySelector('object')).toBeTruthy()
  })
})
