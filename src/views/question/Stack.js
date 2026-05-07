const items = new WeakMap()
export default class Stack {
    constructor() {
        items.set(this, [])
    }
    push(ele) {
        const s = items.get(this)
        s.push(ele)
    }
    pop() {
        const s = items.get(this)
        return s.pop()
    }
    peek() {
        const s = items.get(this)
        return s[s.length - 1]
    }
    isEmpty() {
        const s = items.get(this)
        return s.length === 0
    }
    clear() {
        const s = items.get(this)
        const result = []
        const length = s.length
        for (let i = 0; i < length; i++) {
            result.push(s.pop(s[i]))
        }
        return result
    }
    repeat(){
      const s = items.get(this)
      return new Set(s).size !== s.length
    }
    print() {
        const s = items.get(this)
        return s.toString()
    }
}
