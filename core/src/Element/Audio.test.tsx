import { render } from '@testing-library/react'
import React from 'react'
import AudioElement from './Audio'

describe('<Audio />', () => {
  it('should render audio element', () => {
    const screen = render(<AudioElement />)
    expect(screen.container.querySelector('audio')).toBeTruthy()
  })
})
