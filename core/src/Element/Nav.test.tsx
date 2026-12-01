import { render } from '@testing-library/react'
import React from 'react'
import NavElement from './Nav'

describe('<Nav />', () => {
  it('should render nav element', () => {
    const screen = render(<NavElement />)
    expect(screen.container.querySelector('nav')).toBeTruthy()
  })
})
