import { faPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import styled from 'styled-components'
import { Theme } from '../../components/Theme'

type Props = {
  hasIcon: boolean
  onClick: () => void
}

export default function AddIconButton(props: Props) {
  if (props.hasIcon) {
    return null
  }

  return (
    <Button type="button" onClick={props.onClick} aria-label="Add icon">
      <FontAwesomeIcon icon={faPlus} size="lg" />
      <span>Add Icon</span>
    </Button>
  )
}

const Button = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.9rem;
  border-radius: 0.6rem;
  border: 1px solid rgba(174, 174, 174, 0.4);
  background-color: transparent;
  color: ${({ theme }: { theme: Theme }) => theme.text};
  font-size: 1rem;
  cursor: pointer;

  &:hover {
    opacity: 0.85;
  }
`