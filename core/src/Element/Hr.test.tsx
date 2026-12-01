import { render } from '@testing-library/react'
import React from 'react'
import HrElement from './Hr'

describe('<Hr />', () => {
  it('should render hr element', () => {
    const screen = render(<HrElement />)
    expect(screen.container.querySelector('hr')).toBeTruthy()
  })
})
