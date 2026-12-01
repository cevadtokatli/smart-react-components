import { render } from '@testing-library/react'
import React from 'react'
import ProgressElement from './Progress'

describe('<Progress />', () => {
  it('should render progress element', () => {
    const screen = render(<ProgressElement />)
    expect(screen.container.querySelector('progress')).toBeTruthy()
  })
})
