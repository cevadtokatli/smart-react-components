import { render } from '@testing-library/react'
import React from 'react'
import H6Element from './H6'

describe('<H6 />', () => {
  it('should render h6 element', () => {
    const screen = render(<H6Element />)
    expect(screen.container.querySelector('h6')).toBeTruthy()
  })
})
