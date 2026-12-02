import { render } from '@testing-library/react'
import React from 'react'
import LabelElement from './Label'

describe('<Label />', () => {
  it('should render label element', () => {
    const screen = render(<LabelElement />)
    expect(screen.container.querySelector('label')).toBeTruthy()
  })
})
