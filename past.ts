import { move, spawn } from "multithreading"

const length = +process.argv[2]
const arr = new Float32Array(length)

for (let i = 0; i < length; i++) {
  arr[i] = Math.random()
}

const standard = (arr: Float32Array) => {
  let total = 0

  for (const num of arr) {
    total += num
  }

  return total
}

const multi = async (arr: Float32Array) => {
  const handle = spawn(move(arr), (data) => data.reduce((a, b) => a + b, 0))
  const res = await handle.join()

  if (!res.ok) throw res.error
  return res.value
}

console.time("standard")
console.log(standard(arr))
console.timeEnd("standard")

console.time("multi")
console.log(await multi(arr))
console.timeEnd("multi")
