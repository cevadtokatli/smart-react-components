import { render } from '@testing-library/react'
import React from 'react'
import PElement from './P'

describe('<P />', () => {
  it('should render p element', () => {
    const screen = render(<PElement />)
    expect(screen.container.querySelector('p')).toBeTruthy()
  })
})
