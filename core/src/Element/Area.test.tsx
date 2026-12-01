import { render } from '@testing-library/react'
import React from 'react'
import AreaElement from './Area'

describe('<Area />', () => {
  it('should render area element', () => {
    const screen = render(<AreaElement />)
    expect(screen.container.querySelector('area')).toBeTruthy()
  })
})
