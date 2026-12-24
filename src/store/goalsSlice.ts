import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Goal } from '../api/types'
import { RootState } from './store'

export interface GoalsState {
  map: IdToGoal
  list: string[]
}

export interface IdToGoal {
  [id: string]: Goal
}

const initialState: GoalsState = {
  map: {},
  list: [],
}

export const goalsSlice = createSlice({
  name: 'goal',
  initialState,
  reducers: {
    setGoals: (state, action: PayloadAction<Goal[]>) => {
      state.map = {}
      state.list = []
      action.payload.forEach((goal) => {
        if (!state.map[goal.id]) {
          state.list.push(goal.id)
        }
        state.map[goal.id] = goal
      })
    },

    createGoal: (state, action: PayloadAction<Goal>) => {
      const exists = Boolean(state.map[action.payload.id])
      state.map[action.payload.id] = action.payload
      if (!exists) {
        state.list.unshift(action.payload.id)
      }
    },

    updateGoal: (state, action: PayloadAction<Goal>) => {
      state.map[action.payload.id] = action.payload
    },
  },
})

export const { setGoals, createGoal, updateGoal } = goalsSlice.actions

export const selectGoalsMap = (state: RootState) => state.goals.map
export const selectGoalsList = (state: RootState) => state.goals.list

export default goalsSlice.reducer
