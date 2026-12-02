import { render } from '@testing-library/react'
import React from 'react'
import HeaderElement from './Header'

describe('<Header />', () => {
  it('should render header element', () => {
    const screen = render(<HeaderElement />)
    expect(screen.container.querySelector('header')).toBeTruthy()
  })
})
