import { render } from '@testing-library/react'
import React from 'react'
import FormElement from './Form'

describe('<Form />', () => {
  it('should render form element', () => {
    const screen = render(<FormElement />)
    expect(screen.container.querySelector('form')).toBeTruthy()
  })
})
