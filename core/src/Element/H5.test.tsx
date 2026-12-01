import { render } from '@testing-library/react'
import React from 'react'
import H5Element from './H5'

describe('<H5 />', () => {
  it('should render h5 element', () => {
    const screen = render(<H5Element />)
    expect(screen.container.querySelector('h5')).toBeTruthy()
  })
})
