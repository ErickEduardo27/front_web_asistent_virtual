import { ref, watch, type Ref } from 'vue'

export function useLocalStorage<T>(
  key: string,
  defaultValue: T,
  options: {
    serializer?: {
      read: (value: string) => T
      write: (value: T) => string
    }
  } = {}
) {
  const {
    serializer = {
      read: JSON.parse,
      write: JSON.stringify
    }
  } = options

  const read = (): T => {
    try {
      const item = localStorage.getItem(key)
      if (item !== null) {
        return serializer.read(item)
      }
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error)
    }
    return defaultValue
  }

  const write = (value: T) => {
    try {
      if (value === null || value === undefined) {
        localStorage.removeItem(key)
      } else {
        localStorage.setItem(key, serializer.write(value))
      }
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error)
    }
  }

  const storedValue = read()
  const state = ref(storedValue) as Ref<T>

  watch(
    state,
    (newValue) => write(newValue),
    { deep: true }
  )

  const setState = (value: T) => {
    state.value = value
  }

  return [state, setState] as const
}