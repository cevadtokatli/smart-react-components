import { render } from '@testing-library/react'
import React from 'react'
import MainElement from './Main'

describe('<Main />', () => {
  it('should render main element', () => {
    const screen = render(<MainElement />)
    expect(screen.container.querySelector('main')).toBeTruthy()
  })
})
