import { render } from '@testing-library/react'
import React from 'react'
import DetailsElement from './Details'

describe('<Details />', () => {
  it('should render details element', () => {
    const screen = render(<DetailsElement />)
    expect(screen.container.querySelector('details')).toBeTruthy()
  })
})
