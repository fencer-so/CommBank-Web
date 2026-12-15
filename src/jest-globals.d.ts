/* Minimal Jest global declarations for test files when @types/jest is not installed. */
declare function describe(name: string, fn: () => void): void
declare function it(name: string, fn: () => void | Promise<void>): void
declare function beforeEach(fn: () => void | Promise<void>): void
declare function afterEach(fn: () => void | Promise<void>): void

interface JestSpyInstance<TResult = unknown, TArgs extends unknown[] = unknown[]> {
  mockResolvedValue(value: Awaited<TResult>): this
  mockResolvedValueOnce(value: Awaited<TResult>): this
  mockRejectedValue(reason: unknown): this
  mockRejectedValueOnce(reason: unknown): this
  mockRestore(): void
}

interface JestMockFn<TResult = unknown, TArgs extends unknown[] = unknown[]> {
  (...args: TArgs): TResult
  mock: {
    calls: TArgs[]
  }
}

declare namespace jest {
  type Mock<TResult = unknown, TArgs extends unknown[] = unknown[]> = JestMockFn<TResult, TArgs>
  type SpyInstance<TResult = unknown, TArgs extends unknown[] = unknown[]> = JestSpyInstance<
    TResult,
    TArgs
  >
}

declare const jest: {
  mock(moduleName: string, factory?: () => unknown): void
  fn<TResult = unknown, TArgs extends unknown[] = unknown[]>(): JestMockFn<TResult, TArgs>
  spyOn<TObject extends object, TMethod extends keyof TObject>(
    object: TObject,
    method: TMethod,
  ): JestSpyInstance
}

declare function expect<T>(actual: T): {
  toBe(expected: unknown): void
  toEqual(expected: unknown): void
  toContain(expected: unknown): void
  toBeNull(): void
  toBeDefined(): void
  toHaveBeenCalledTimes(count: number): void
  toHaveBeenCalledWith(...args: unknown[]): void
  toMatchObject(expected: Record<string, unknown>): void
  not: {
    toBeNull(): void
    toHaveBeenCalled(): void
  }
}
