import { Contract, uint64 } from '@algorandfoundation/algorand-typescript'

type TestInputStruct = {
  x: uint64
  y: uint64
}

export class HelloWorld extends Contract {
  hello(test: TestInputStruct[]): uint64 {
    let sum: uint64 = 0
    for (let i: uint64 = 0; i < test.length; i++) {
      sum += test[i].x + test[i].y
    }
    return sum
  }
}
