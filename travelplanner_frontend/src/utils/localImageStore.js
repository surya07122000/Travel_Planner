// Simple helper that stores image metadata mapping in localStorage
const KEY = 'trip_images_meta'

export function addImageMeta(destination, filename){
  const store = JSON.parse(localStorage.getItem(KEY) || '{}')
  store[destination] = store[destination] || []
  store[destination].push(filename)
  localStorage.setItem(KEY, JSON.stringify(store))
}

export function getImages(destination){
  const store = JSON.parse(localStorage.getItem(KEY) || '{}')
  return store[destination] || []
}

export default { addImageMeta, getImages }