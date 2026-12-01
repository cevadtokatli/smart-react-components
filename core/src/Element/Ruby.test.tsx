import { render } from '@testing-library/react'
import React from 'react'
import RubyElement from './Ruby'

describe('<Ruby />', () => {
  it('should render ruby element', () => {
    const screen = render(<RubyElement />)
    expect(screen.container.querySelector('ruby')).toBeTruthy()
  })
})
