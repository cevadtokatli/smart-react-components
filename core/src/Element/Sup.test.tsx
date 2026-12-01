import { render } from '@testing-library/react'
import React from 'react'
import SupElement from './Sup'

describe('<Sup />', () => {
  it('should render sup element', () => {
    const screen = render(<SupElement />)
    expect(screen.container.querySelector('sup')).toBeTruthy()
  })
})
