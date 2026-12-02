import { render } from '@testing-library/react'
import React from 'react'
import H1Element from './H1'

describe('<H1 />', () => {
  it('should render h1 element', () => {
    const screen = render(<H1Element />)
    expect(screen.container.querySelector('h1')).toBeTruthy()
  })
})
