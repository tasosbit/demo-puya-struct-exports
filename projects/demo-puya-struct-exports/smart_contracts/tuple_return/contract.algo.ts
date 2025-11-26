import { Contract, uint64 } from '@algorandfoundation/algorand-typescript'

type TestInputStruct = {
  x: uint64
  y: uint64
}


export class TupleReturn extends Contract {
  hello(name: string): TestInputStruct[] {
    return [{ x: 1, y: 2 }, { x: 3, y: 4 } ]
  }
}
