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
): [Ref<T>, (value: T) => void] {
  const {
    serializer = {
      read: JSON.parse,
      write: JSON.stringify
    }
  } = options

  const read = () => {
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
  const state = ref<T>(storedValue)

  watch(
    state,
    (newValue) => write(newValue),
    { deep: true }
  )

  return [state, (value: T) => {
    state.value = value
  }]
}