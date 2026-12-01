import { render } from '@testing-library/react'
import React from 'react'
import FieldsetElement from './Fieldset'

describe('<Fieldset />', () => {
  it('should render fieldset element', () => {
    const screen = render(<FieldsetElement />)
    expect(screen.container.querySelector('fieldset')).toBeTruthy()
  })
})
