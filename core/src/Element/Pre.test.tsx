import { render } from '@testing-library/react'
import React from 'react'
import PreElement from './Pre'

describe('<Pre />', () => {
  it('should render pre element', () => {
    const screen = render(<PreElement />)
    expect(screen.container.querySelector('pre')).toBeTruthy()
  })
})
