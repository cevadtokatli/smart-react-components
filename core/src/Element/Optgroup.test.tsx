import { render } from '@testing-library/react'
import React from 'react'
import OptgroupElement from './Optgroup'

describe('<Optgroup />', () => {
  it('should render optgroup element', () => {
    const screen = render(<OptgroupElement />)
    expect(screen.container.querySelector('optgroup')).toBeTruthy()
  })
})
