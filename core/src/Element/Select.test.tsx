import { render } from '@testing-library/react'
import React from 'react'
import SelectElement from './Select'

describe('<Select />', () => {
  it('should render select element', () => {
    const screen = render(<SelectElement />)
    expect(screen.container.querySelector('select')).toBeTruthy()
  })
})
