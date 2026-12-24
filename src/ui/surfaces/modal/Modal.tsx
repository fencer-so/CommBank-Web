import { faTimes } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import styled from 'styled-components'
import { Goal } from '../../../api/types'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import {
  selectContent,
  selectIsOpen,
  selectType,
  setIsOpen as setIsOpenRedux,
} from '../../../store/modalSlice'
import { TransparentButton } from '../../components/TransparentButton'
import { GoalManager } from '../../features/goalmanager/GoalManager'
import { media } from '../../utils/media'

export default function Modal() {
  const dispatch = useAppDispatch()
  const isOpen = useAppSelector(selectIsOpen)
  const content = useAppSelector(selectContent)
  const type = useAppSelector(selectType)

  const renderSwitch = () => {
    switch (type) {
      case 'Goal':
        return <GoalManager goal={content as Goal} />
    }
  }

  if (!isOpen || content === null) return null

  const onClick = (event: React.MouseEvent) => event.stopPropagation()

  const closeModal = (event: React.MouseEvent) => {
    event.stopPropagation()
    dispatch(setIsOpenRedux(false))
  }

  return (
    <Container onClick={onClick}>
      <CloseButton onClick={closeModal} aria-label="Close modal">
        <FontAwesomeIcon icon={faTimes} size="2x" />
      </CloseButton>
      {renderSwitch()}
    </Container>
  )
}

export const Container = styled.div`
  position: relative;
  width: 90%;
  max-width: 1000px;
  min-height: 540px;
  max-height: 90vh;
  background-color: ${({ theme }) => theme.modalBackground};
  border-radius: 2rem;
  padding: 5rem 6rem;
  overflow-y: auto;
  z-index: 100;

  ${media('<=tablet')} {
    width: 92%;
    min-height: 460px;
    max-height: 88vh;
    padding: 3.5rem 3rem;
  }

  ${media('<tablet')} {
    width: 96%;
    min-height: auto;
    max-height: 90vh;
    padding: 3rem 2rem;
    border-radius: 1.6rem;
  }
`

const CloseButton = styled(TransparentButton)`
  position: absolute;
  top: 2rem;
  right: 2.2rem;
  z-index: 30;
  opacity: 0.7;

  &:hover {
    opacity: 1;
  }

  ${media('<tablet')} {
    top: 1.6rem;
    right: 1.6rem;
  }
`
