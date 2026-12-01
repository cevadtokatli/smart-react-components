import { render } from '@testing-library/react'
import React from 'react'
import DivElement from './Div'

describe('<Div />', () => {
  it('should render div element', () => {
    const screen = render(<DivElement />)
    expect(screen.container.querySelector('div')).toBeTruthy()
  })
})
