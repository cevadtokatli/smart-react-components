import { render } from '@testing-library/react'
import React from 'react'
import TheadElement from './Thead'

describe('<Thead />', () => {
  it('should render thead element', () => {
    const screen = render(<table><TheadElement /></table>)
    expect(screen.container.querySelector('thead')).toBeTruthy()
  })
})
