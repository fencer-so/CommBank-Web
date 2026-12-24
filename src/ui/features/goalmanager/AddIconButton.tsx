import { faSmile } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import styled from 'styled-components'
import { TransparentButton } from '../../components/TransparentButton'

type Props = { hasIcon: boolean; onClick: (event: React.MouseEvent) => void }

export default function AddIconButton(props: Props) {
  if (props.hasIcon) return null

  return (
    <Container>
      <Button onClick={props.onClick} aria-label="Add goal icon">
        <FontAwesomeIcon icon={faSmile} size="2x" />
        <Text>Add icon</Text>
      </Button>
    </Container>
  )
}

const Container = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 0.8rem;
`

const Button = styled(TransparentButton)`
  display: flex;
  flex-direction: row;
  align-items: center;

  svg {
    color: rgba(174, 174, 174, 1);
  }

  &:hover span,
  &:hover svg {
    opacity: 0.8;
  }
`

const Text = styled.span`
  margin-left: 0.6rem;
  font-size: 1.5rem;
  color: rgba(174, 174, 174, 1);
`
