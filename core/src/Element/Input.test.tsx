import { render } from '@testing-library/react'
import React from 'react'
import InputElement from './Input'

describe('<Input />', () => {
  it('should render input element', () => {
    const screen = render(<InputElement />)
    expect(screen.container.querySelector('input')).toBeTruthy()
  })
})
