import { render } from '@testing-library/react'
import React from 'react'
import BElement from './B'

describe('<B />', () => {
  it('should render b element', () => {
    const screen = render(<BElement />)
    expect(screen.container.querySelector('b')).toBeTruthy()
  })
})
