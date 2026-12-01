import { render } from '@testing-library/react'
import React from 'react'
import OptionElement from './Option'

describe('<Option />', () => {
  it('should render option element', () => {
    const screen = render(<OptionElement />)
    expect(screen.container.querySelector('option')).toBeTruthy()
  })
})
