import axios from 'axios'
import { API_ROOT, updateGoal } from './lib'
import { Goal } from './types'

const sampleGoal: Goal = {
  id: '62a3f587102e921da1253d32',
  name: 'House Down Payment',
  targetAmount: 100000,
  balance: 73501.82,
  targetDate: '2025-01-08T05:00:00.000Z' as unknown as Date,
  created: '2022-06-11T01:53:10.857Z' as unknown as Date,
  accountId: 'account-1',
  transactionIds: [],
  tagIds: [],
  icon: '🤺',
}

describe('api/lib updateGoal', () => {
  let putSpy: jest.SpyInstance

  beforeEach(() => {
    putSpy = jest.spyOn(axios, 'put')
  })

  afterEach(() => {
    putSpy.mockRestore()
  })

  it('sends an HTTP PUT request to /api/Goal/{id} with updatedGoal and returns true on success', async () => {
    putSpy.mockResolvedValue({ status: 204, data: '' })

    const ok = await updateGoal(sampleGoal.id, sampleGoal)

    expect(ok).toBe(true)
    expect(putSpy).toHaveBeenCalledTimes(1)
    expect(putSpy).toHaveBeenCalledWith(`${API_ROOT}/api/Goal/${sampleGoal.id}`, sampleGoal)
  })

  it('returns false when the PUT request fails', async () => {
    putSpy.mockRejectedValue(new Error('Network Error'))

    const ok = await updateGoal(sampleGoal.id, sampleGoal)

    expect(ok).toBe(false)
    expect(putSpy).toHaveBeenCalledTimes(1)
  })

  it('returns false without calling axios.put when goalId is empty', async () => {
    const ok = await updateGoal('   ', sampleGoal)

    expect(ok).toBe(false)
    expect(putSpy).not.toHaveBeenCalled()
  })
})
