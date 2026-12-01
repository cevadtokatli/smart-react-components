import { render } from '@testing-library/react'
import React from 'react'
import InsElement from './Ins'

describe('<Ins />', () => {
  it('should render ins element', () => {
    const screen = render(<InsElement />)
    expect(screen.container.querySelector('ins')).toBeTruthy()
  })
})
