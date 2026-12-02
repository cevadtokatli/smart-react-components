import { render } from '@testing-library/react'
import React from 'react'
import VarElement from './Var'

describe('<Var />', () => {
  it('should render var element', () => {
    const screen = render(<VarElement />)
    expect(screen.container.querySelector('var')).toBeTruthy()
  })
})
